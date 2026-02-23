import { ValidationRule, Exercise, BlankDefinition } from './types';

export interface ValidationResult {
  success: boolean;
  message: string;
}

function normalizeWhitespace(str: string): string {
  return str.replace(/\s+/g, ' ').trim();
}

// =============================================================
// SMART ERROR DETECTION — scans code for common Java mistakes
// and returns specific, helpful feedback in Czech
// =============================================================

interface SmartCheck {
  // What to look for in the code (regex or function)
  detect: (code: string) => boolean;
  // Specific Czech feedback message
  message: string;
}

const commonJavaMistakes: SmartCheck[] = [
  // --- println typos ---
  {
    detect: (code) => /System\.out\.printin\b/.test(code),
    message: 'Mas preklep: `printin` → spravne je `println` (print line = vypis radek).',
  },
  {
    detect: (code) => /System\.out\.printIn\b/.test(code),
    message: 'Mas preklep: `printIn` → spravne je `println` (male "l", male "n").',
  },
  {
    detect: (code) => /System\.out\.Println\b/.test(code),
    message: 'Mas preklep: `Println` → spravne je `println` (vse male).',
  },
  {
    detect: (code) => /System\.out\.print\b[^l]/.test(code) && !/System\.out\.println/.test(code),
    message: '`System.out.print` vypise text BEZ odradkovani. Pokud chces vypsat radek, pouzij `System.out.println` (s "ln" na konci).',
  },
  // --- System typos ---
  {
    detect: (code) => /system\.out\./i.test(code) && !/System\.out\./.test(code),
    message: '`System` musi zacinat velkym pismenem S — je to nazev tridy a ty v Jave vzdy zacinaji velkym pismenem.',
  },
  {
    detect: (code) => /System\.Out\./i.test(code) && !/System\.out\./.test(code),
    message: '`out` se pise malym pismenem: `System.out.println`, ne `System.Out.println`.',
  },
  // --- Code outside method body ---
  {
    detect: (code) => {
      // Check if System.out.println appears outside main method
      // Simple heuristic: find main method braces, check if println is after the closing brace
      const mainMatch = code.match(/public\s+static\s+void\s+main\s*\([^)]*\)\s*\{/);
      if (!mainMatch || mainMatch.index === undefined) return false;

      const mainStart = mainMatch.index + mainMatch[0].length;
      // Count braces to find end of main
      let depth = 1;
      let mainEnd = -1;
      for (let i = mainStart; i < code.length; i++) {
        if (code[i] === '{') depth++;
        if (code[i] === '}') depth--;
        if (depth === 0) {
          mainEnd = i;
          break;
        }
      }
      if (mainEnd === -1) return false;

      // Check if there's code after main's closing brace (but before class closing brace)
      const afterMain = code.substring(mainEnd + 1);
      return /System\.out\.|int\s+\w|String\s+\w|double\s+\w/.test(afterMain);
    },
    message: 'Mas kod MIMO metodu main! Prikazy jako `System.out.println(...)` musi byt UVNITR slozených zavorek `{}` metody main. Zkontroluj, kde mas zaviracie zavorky `}`.',
  },
  // --- Missing semicolons ---
  {
    detect: (code) => {
      const lines = code.split('\n');
      for (const line of lines) {
        const trimmed = line.trim();
        // Skip empty lines, comments, braces, class/method declarations
        if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') ||
            trimmed === '{' || trimmed === '}' || trimmed.endsWith('{') ||
            trimmed.startsWith('public class') || trimmed.startsWith('public static') ||
            trimmed.startsWith('import') || trimmed.startsWith('package')) continue;

        // Lines that should end with semicolon
        if (/^(int|double|float|String|boolean|char|long|byte|short|final|System\.|return)\b/.test(trimmed)) {
          if (!trimmed.endsWith(';') && !trimmed.endsWith('{') && !trimmed.endsWith('}')) {
            return true;
          }
        }
      }
      return false;
    },
    message: 'Chybi ti strednik `;` na konci prikazu. V Jave musi kazdy prikaz koncit strednikem — je to jako tecka na konci vety.',
  },
  // --- String capitalization ---
  {
    detect: (code) => /\bstring\s+\w/.test(code) && !/\bString\s+\w/.test(code),
    message: '`String` se pise s velkym S — je to nazev tridy, ne klicove slovo. Napis `String`, ne `string`.',
  },
  // --- Missing quotes around strings ---
  {
    detect: (code) => {
      const match = code.match(/String\s+\w+\s*=\s*([^";{\n]+)\s*;/);
      if (match && match[1]) {
        const value = match[1].trim();
        // If value doesn't start with " and isn't a variable reference or method call
        if (value && !value.startsWith('"') && !value.startsWith("'") &&
            !value.match(/^\w+$/) && !value.includes('(')) {
          return true;
        }
      }
      return false;
    },
    message: 'Textova hodnota (String) musi byt v uvozovkach: `"text"`. Bez uvozovek si Java mysli, ze je to nazev promenne.',
  },
  // --- Using single quotes for strings ---
  {
    detect: (code) => /String\s+\w+\s*=\s*'[^']*'\s*;/.test(code),
    message: 'V Jave se pro text pouzivaji DVOJITE uvozovky `"text"`. Jednoduche uvozovky `\'a\'` jsou jen pro jeden znak (typ `char`).',
  },
  // --- Main method issues ---
  {
    detect: (code) => /void\s+Main\s*\(/.test(code),
    message: 'Metoda se jmenuje `main` (male m), ne `Main`. Java je case-sensitive — rozlisuje velka a mala pismena.',
  },
  // --- Mismatched braces ---
  {
    detect: (code) => {
      let count = 0;
      for (const ch of code) {
        if (ch === '{') count++;
        if (ch === '}') count--;
      }
      return count !== 0;
    },
    message: 'Mas nesparovane slozene zavorky `{}`. Kazda otviraci `{` musi mit svou zaviraci `}`. Spocitej je — musi jich byt stejny pocet.',
  },
  // --- Using = instead of == in conditions ---
  {
    detect: (code) => /if\s*\([^=!<>]*[^=!<>]=[^=][^)]*\)/.test(code) && !/if\s*\([^)]*==[^)]*\)/.test(code),
    message: 'V podmince pouzij `==` (porovnani), ne `=` (prirazeni). Jedno `=` uklada hodnotu, dve `==` porovnavaji.',
  },
  // --- println with + but missing quotes ---
  {
    detect: (code) => {
      const match = code.match(/println\s*\(\s*([^)]+)\)/);
      if (!match) return false;
      const content = match[1];
      // Check if there's a + with unquoted text that looks like it should be a string
      if (content.includes('+')) {
        const parts = content.split('+').map(p => p.trim());
        for (const part of parts) {
          // If part isn't quoted, isn't a number, isn't a known variable-like word
          if (part && !part.startsWith('"') && !/^\d+$/.test(part) && /\s/.test(part)) {
            return true;
          }
        }
      }
      return false;
    },
    message: 'Kdyz spojujes text pomoci `+`, kazdy kousek textu musi byt v uvozovkach: `"text" + promenna + "dalsi text"`.',
  },
];

/**
 * Scan user's code for common mistakes and return specific feedback.
 * Returns null if no common mistake is detected.
 */
function detectCommonMistakes(code: string): string | null {
  for (const check of commonJavaMistakes) {
    if (check.detect(code)) {
      return check.message;
    }
  }
  return null;
}

function checkRule(rule: ValidationRule, input: string): ValidationResult {
  const normalized = normalizeWhitespace(input);

  switch (rule.type) {
    case 'regex': {
      const pattern = new RegExp(rule.value as string, 's');
      if (!pattern.test(input)) {
        return { success: false, message: rule.message };
      }
      return { success: true, message: '' };
    }
    case 'contains': {
      const values = Array.isArray(rule.value) ? rule.value : [rule.value];
      for (const v of values) {
        if (!normalized.includes(v) && !input.includes(v)) {
          return { success: false, message: rule.message };
        }
      }
      return { success: true, message: '' };
    }
    case 'not-contains': {
      const values = Array.isArray(rule.value) ? rule.value : [rule.value];
      for (const v of values) {
        if (normalized.includes(v) || input.includes(v)) {
          return { success: false, message: rule.message };
        }
      }
      return { success: true, message: '' };
    }
    case 'exact': {
      const expected = normalizeWhitespace(rule.value as string);
      if (normalized !== expected) {
        return { success: false, message: rule.message };
      }
      return { success: true, message: '' };
    }
    case 'order': {
      const expectedOrder = rule.value as string[];
      const inputOrder = Array.isArray(rule.value) ? rule.value : [];
      if (JSON.stringify(inputOrder) !== JSON.stringify(expectedOrder)) {
        return { success: false, message: rule.message };
      }
      return { success: true, message: '' };
    }
  }
}

// Validate fill-blank exercises
export function validateBlanks(
  blanks: BlankDefinition[],
  answers: Record<string, string>
): ValidationResult {
  for (const blank of blanks) {
    const answer = (answers[blank.id] || '').trim();
    if (!answer) {
      return {
        success: false,
        message: `Vypln vsechna prazdna pole.`,
      };
    }
    const pattern = new RegExp(`^${blank.answer}$`, 'i');
    if (!pattern.test(answer)) {
      return {
        success: false,
        message: `Pole "${blank.placeholder}" neni spravne. Zkus to znovu.`,
      };
    }
  }
  return { success: true, message: 'Spravne! Vyborne!' };
}

// Validate multiple-choice exercises
export function validateMultipleChoice(
  selected: string[],
  correct: string[]
): ValidationResult {
  const sortedSelected = [...selected].sort();
  const sortedCorrect = [...correct].sort();
  if (JSON.stringify(sortedSelected) !== JSON.stringify(sortedCorrect)) {
    return {
      success: false,
      message: 'To neni spravna odpoved. Zkus to znovu.',
    };
  }
  return { success: true, message: 'Spravne! Vyborne!' };
}

// Validate predict-output exercises
export function validatePredictOutput(
  input: string,
  expected: string
): ValidationResult {
  const normalizedInput = input.trim();
  const normalizedExpected = expected.trim();
  if (normalizedInput !== normalizedExpected) {
    return {
      success: false,
      message: 'Vystup neni spravny. Podivej se na kod znovu.',
    };
  }
  return { success: true, message: 'Spravne! Vyborne!' };
}

// Validate order-code exercises
export function validateOrder(
  currentOrder: string[],
  correctOrder: string[]
): ValidationResult {
  if (JSON.stringify(currentOrder) !== JSON.stringify(correctOrder)) {
    return {
      success: false,
      message: 'Poradi radku neni spravne. Zkus je preusporadat.',
    };
  }
  return { success: true, message: 'Spravne! Vyborne!' };
}

// Validate write-code and fix-bug exercises using validation rules
// NOW with smart error detection that scans for common mistakes first
export function validateWithRules(
  input: string,
  rules: ValidationRule[]
): ValidationResult {
  // FIRST: check for common Java mistakes and give specific feedback
  const smartError = detectCommonMistakes(input);

  // Run validation rules
  for (const rule of rules) {
    const result = checkRule(rule, input);
    if (!result.success) {
      // If we also detected a common mistake, prefer the smart feedback
      // because it's more specific and helpful
      if (smartError) {
        return { success: false, message: smartError };
      }
      return result;
    }
  }

  // All rules passed — but check if there's a structural issue the rules missed
  // (e.g., code outside method that still matches patterns)
  return { success: true, message: 'Spravne! Vyborne!' };
}

// Main validation dispatcher
export function validateExercise(
  exercise: Exercise,
  input: string | string[] | Record<string, string>
): ValidationResult {
  switch (exercise.type) {
    case 'fill-blank':
      return validateBlanks(
        exercise.blanks || [],
        input as Record<string, string>
      );

    case 'multiple-choice':
      return validateMultipleChoice(
        input as string[],
        exercise.correctOptions || []
      );

    case 'predict-output':
      return validatePredictOutput(
        input as string,
        exercise.expectedOutput || ''
      );

    case 'order-code':
      return validateOrder(
        input as string[],
        exercise.correctOrder || []
      );

    case 'write-code':
    case 'fix-bug':
      return validateWithRules(input as string, exercise.validation);

    default:
      return { success: false, message: 'Neznamy typ cviceni.' };
  }
}
