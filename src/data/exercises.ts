import { Exercise, Section } from '@/lib/types';

export const sections: Section[] = [
  {
    id: 1,
    title: 'Proměnné a datové typy',
    description: 'Základy Javy — proměnné, typy, přiřazení hodnot',
    icon: 'Variable',
    exerciseIds: [1, 2, 3, 4, 5, 6, 7, 8],
    requiredToUnlock: 6,
  },
  {
    id: 2,
    title: 'Operátory',
    description: 'Aritmetické, porovnávací a logické operátory',
    icon: 'Calculator',
    exerciseIds: [9, 10, 11, 12, 13, 14, 15, 16],
    requiredToUnlock: 6,
  },
  {
    id: 3,
    title: 'Podmínky a cykly',
    description: 'Řízení toku programu — if, switch, for, while',
    icon: 'GitBranch',
    exerciseIds: [17, 18, 19, 20, 21, 22, 23, 24],
    requiredToUnlock: 6,
  },
  {
    id: 4,
    title: 'Třídy a objekty',
    description: 'Objektově orientované programování — třídy, konstruktory, zapouzdření',
    icon: 'Box',
    exerciseIds: [25, 26, 27, 28, 29, 30, 31, 32],
    requiredToUnlock: 6,
  },
  {
    id: 5,
    title: 'Metody',
    description: 'Metody, parametry, návratové hodnoty, přetěžování',
    icon: 'Wrench',
    exerciseIds: [33, 34, 35, 36, 37, 38, 39, 40],
    requiredToUnlock: 6,
  },
  {
    id: 6,
    title: 'Boss Level — Mini projekt',
    description: 'Komplexní úlohy spojující vše dohromady',
    icon: 'Trophy',
    exerciseIds: [41, 42, 43, 44],
    requiredToUnlock: 4,
  },
];

export const exercises: Exercise[] = [
  // =====================================================
  // SECTION 1: Proměnné a datové typy (exercises 1-8)
  // =====================================================
  {
    id: 1,
    sectionId: 1,
    title: 'Tvůj první program',
    type: 'fill-blank',
    difficulty: 'easy',
    description:
      'Doplň chybějící části, aby program vypsal "Ahoj svete!" do konzole.',
    lesson: {
      title: 'Jak funguje Java program',
      steps: [
        { text: '`public class Main` — každý Java program musí být uvnitř "třídy". Třída je pojmenovaný blok kódu. `Main` je její název. Tohle je povinný obal, bude tam vždy.' },
        { text: '`public static void main(...)` — tady program ZAČÍNÁ běžet. Java vždy hledá metodu s názvem `main` a spustí ji. Je to jako vstupní dveře do programu.' },
        { text: '`String[] args` — toto je parametr metody main. `String` znamená text, `[]` znamená pole (seznam), `args` je jen název. Celé to říká: "main může dostat seznam textů z příkazové řádky." V praxi to zatím nepoužiješ, ale Java to vždy vyžaduje. Do prvního pole napiš:', highlight: 'String[] args' },
        { text: '`System.out.println(...)` — příkaz pro výpis textu na obrazovku. `System.out` je výstupní kanál, `println` znamená "print line" (vypiš řádek). Do druhého pole napiš:', highlight: 'System.out.println' },
        { text: 'Text v uvozovkách `"Ahoj svete!"` je tzv. String (textový řetězec). Uvozovky říkají Javě: "tohle je text, ne kód."' },
      ],
    },
    code: `public class Main {
    public static void main(___1___) {
        ___2___("Ahoj svete!");
    }
}`,
    blanks: [
      { id: '1', placeholder: 'parametry main', answer: 'String\\[\\]\\s*args|String\\s+args\\[\\]' },
      { id: '2', placeholder: 'výpis do konzole', answer: 'System\\.out\\.println' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Metoda main vždy přijímá pole Stringů jako parametr.' },
      { level: 2, text: 'Parametr se zapisuje jako `String[] args`.' },
      { level: 3, text: 'Řešení: `String[] args` a `System.out.println`' },
    ],
  },
  {
    id: 2,
    sectionId: 1,
    title: 'Deklarace proměnné',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň kód tak, aby se vytvořila celočíselná proměnná `vek` s hodnotou 20.',
    lesson: {
      title: 'Co je proměnná',
      steps: [
        { text: 'Proměnná je pojmenované místo v paměti, kam si uložíš hodnotu. Představ si ji jako krabičku s nálepkou — nálepka je název, obsah je hodnota.' },
        { text: 'V Javě musíš u každé proměnné říct, jaký TYP dat bude uchovávat. `int` je typ pro celá čísla (1, 42, -5). Existují i jiné typy — `double` pro desetinná čísla, `String` pro text, `boolean` pro pravda/nepravda. Do prvního pole napiš:', highlight: 'int' },
        { text: 'Za typ napíšeš název proměnné (`vek`), pak rovnítko `=` (v Javě `=` znamená "ulož hodnotu do proměnné", ne "rovná se"), a za rovnítko samotnou hodnotu. Do druhého pole napiš:', highlight: '20' },
        { text: 'Celý řádek `int vek = 20;` se čte: "Vytvoř proměnnou typu celé číslo, pojmenuj ji vek, a ulož do ní hodnotu 20." Středník `;` ukončuje příkaz — je to jako tečka na konci věty.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        ___1___ vek = ___2___;
        System.out.println(vek);
    }
}`,
    blanks: [
      { id: '1', placeholder: 'datový typ', answer: 'int' },
      { id: '2', placeholder: 'hodnota', answer: '20' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Pro celá čísla v Javě používáme datový typ `int`.' },
      { level: 2, text: 'Celé číslo nepotřebuje uvozovky — píše se přímo.' },
      { level: 3, text: 'Řešení: `int` a `20`' },
    ],
  },
  {
    id: 3,
    sectionId: 1,
    title: 'Datové typy',
    type: 'multiple-choice',
    difficulty: 'easy',
    description: 'Který datový typ je vhodný pro uložení desetinného čísla, např. 3.14?',
    lesson: {
      title: 'Přehled základních datových typů',
      steps: [
        { text: '`int` (celé číslo) — uchovává čísla bez desetinné čárky: 1, 42, -5, 0. Nemůže uchovávat 3.14 — na to je moc "úzký".', highlight: 'int' },
        { text: '`double` (desetinné číslo) — uchovává čísla s desetinnou tečkou: 3.14, -0.5, 100.0. Název "double" je z "double precision" (dvojitá přesnost). V Javě se používá tečka, ne čárka.', highlight: 'double' },
        { text: '`String` (text) — uchovává text, vždy v uvozovkách: "Ahoj", "Jan", "123" (pozor — "123" je TEXT, ne číslo!). Píše se s velkým S, protože String je třída, ne primitivní typ.', highlight: 'String' },
        { text: '`boolean` (pravda/nepravda) — jen dvě možné hodnoty: `true` (pravda) a `false` (nepravda). Používá se pro podmínky: "je uživatel přihlášen? true/false".', highlight: 'boolean' },
      ],
      summary: 'Který z těchto typů pojme číslo jako 3.14?',
    },
    options: [
      { label: 'int', value: 'int' },
      { label: 'double', value: 'double' },
      { label: 'String', value: 'String' },
      { label: 'boolean', value: 'boolean' },
    ],
    correctOptions: ['double'],
    validation: [],
    hints: [
      { level: 1, text: '`int` uchovává pouze celá čísla.' },
      { level: 2, text: 'Pro desetinná čísla Java nabízí `float` a `double`.' },
      { level: 3, text: 'Správná odpověď je `double`.' },
    ],
  },
  {
    id: 4,
    sectionId: 1,
    title: 'String vs int',
    type: 'fix-bug',
    difficulty: 'easy',
    description:
      'Následující kód obsahuje chybu. Najdi ji a oprav tak, aby se správně přiřadilo číslo 25 do proměnné `vek`.',
    lesson: {
      title: 'Rozdíl mezi číslem a textem',
      steps: [
        { text: 'V Javě je OBROVSKÝ rozdíl mezi `25` a `"25"`. Bez uvozovek je to číslo (int) — můžeš s ním počítat. S uvozovkami je to text (String) — je to jen shluk znaků.' },
        { text: 'Proměnná typu `int` může uchovávat JEN čísla (bez uvozovek). Pokud napíšeš `int vek = "25";`, Java ohlásí chybu, protože se snažíš dát text do krabičky na čísla.' },
        { text: 'Tvůj úkol: podívej se na řádek 3 — číslo 25 je v uvozovkách, ale proměnná je typu `int`. Smaž uvozovky, aby z textu bylo číslo.', highlight: '"25" → 25' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int vek = "25";
        System.out.println(vek);
    }
}`,
    validation: [
      { type: 'contains', value: 'int vek', message: 'Proměnná `vek` musí být typu `int`.' },
      { type: 'regex', value: 'int\\s+vek\\s*=\\s*25\\s*;', message: 'Hodnota 25 nesmí být v uvozovkách — je to číslo, ne text.' },
      { type: 'not-contains', value: '"25"', message: 'Odstraň uvozovky kolem čísla 25.' },
    ],
    hints: [
      { level: 1, text: 'Proměnná je typu `int`, ale přiřazená hodnota vypadá jako String.' },
      { level: 2, text: 'Čísla se v Javě nepíší do uvozovek. Uvozovky značí textový řetězec.' },
      { level: 3, text: 'Řešení: Změň `"25"` na `25` (bez uvozovek).' },
    ],
  },
  {
    id: 5,
    sectionId: 1,
    title: 'Inicializace proměnných',
    type: 'write-code',
    difficulty: 'easy',
    description:
      'Napiš kód, který deklaruje proměnnou `jmeno` typu `String` s hodnotou "Jan" a proměnnou `vek` typu `int` s hodnotou 21. Obě vypiš na konzoli.',
    lesson: {
      title: 'Jak deklarovat proměnnou',
      steps: [
        { text: 'Vzor pro vytvoření proměnné je vždy stejný: `typ název = hodnota;`. Pro textovou proměnnou: `String` je typ, `jmeno` je název, `"Jan"` je hodnota (text musí být v uvozovkách).', highlight: 'String jmeno = "Jan";' },
        { text: 'Pro celočíselnou proměnnou: `int` je typ, `vek` je název, `21` je hodnota (číslo se píše BEZ uvozovek).', highlight: 'int vek = 21;' },
        { text: 'Pro výpis hodnoty proměnné použij `System.out.println(...)`. Pozor na přesný zápis — `println` se čte "print line" a píše se p-r-i-n-t-l-n (L jako line, N jako new). Do závorky dej název proměnné BEZ uvozovek:', highlight: 'System.out.println(jmeno);' },
        { text: 'DŮLEŽITÉ: Všechny 4 řádky piš DOVNITŘ metody main — to znamená mezi její složené závorky `{ }`. V editoru uvidíš komentář `// Tvůj kód zde` — napiš svůj kód tam (komentář můžeš smazat). Kód mimo main nebude fungovat!' },
      ],
    },
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Tvuj kod zde
    }
}`,
    validation: [
      { type: 'regex', value: 'String\\s+jmeno\\s*=\\s*"Jan"\\s*;', message: 'Deklaruj promennou `jmeno` typu String s hodnotou "Jan". Vzor: `String jmeno = "Jan";`' },
      { type: 'regex', value: 'int\\s+vek\\s*=\\s*21\\s*;', message: 'Deklaruj promennou `vek` typu int s hodnotou 21. Vzor: `int vek = 21;`' },
      { type: 'regex', value: 'System\\.out\\.println\\s*\\(\\s*jmeno\\s*\\)', message: 'Vypis promennou jmeno: `System.out.println(jmeno);` — pozor na presny zapis println (L jako Line, N jako New).' },
      { type: 'regex', value: 'System\\.out\\.println\\s*\\(\\s*vek\\s*\\)', message: 'Vypis promennou vek: `System.out.println(vek);`' },
    ],
    expectedOutput: 'Jan\n21',
    hints: [
      { level: 1, text: 'Potrebujes 4 radky: 2 deklarace promennych + 2 vypisy. Vsechny musi byt UVNITR metody main.' },
      { level: 2, text: 'Deklarace: `String jmeno = "Jan";` a `int vek = 21;`\nVypis: `System.out.println(jmeno);` — pozor, println se pise s malym L a N na konci.' },
      { level: 3, text: 'Cele reseni (napis mezi zavorky main):\n```\nString jmeno = "Jan";\nint vek = 21;\nSystem.out.println(jmeno);\nSystem.out.println(vek);\n```' },
    ],
  },
  {
    id: 6,
    sectionId: 1,
    title: 'Co vypíše?',
    type: 'predict-output',
    difficulty: 'easy',
    description: 'Co vypíše následující kód?',
    lesson: {
      title: 'Spojování textu (konkatenace)',
      steps: [
        { text: 'Operátor `+` má v Javě dva významy. Mezi čísly sčítá: `3 + 5` = `8`. Ale mezi Stringy (texty) je SPOJUJE — říká se tomu konkatenace.' },
        { text: 'Příklad: `"Ahoj" + " " + "svete"` vytvoří jeden String `"Ahoj svete"`. Prostě se texty nalepí za sebe.' },
        { text: 'Zajímavost: když spojíš String s číslem (int), Java automaticky převede číslo na text a spojí je. Takže `"Věk: " + 22` vytvoří `"Věk: 22"`.' },
        { text: 'Přečti si kód pozorně — sleduj, jaké hodnoty mají proměnné a jak se spojí v println. Napiš přesný výstup do pole níže.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        String jmeno = "Anna";
        int vek = 22;
        System.out.println(jmeno + " ma " + vek + " let.");
    }
}`,
    expectedOutput: 'Anna ma 22 let.',
    validation: [],
    hints: [
      { level: 1, text: 'Operátor `+` u Stringu spojuje texty dohromady (konkatenace).' },
      { level: 2, text: 'Když spojíš String s int, Java automaticky převede číslo na text.' },
      { level: 3, text: 'Výstup: `Anna ma 22 let.`' },
    ],
  },
  {
    id: 7,
    sectionId: 1,
    title: 'Přetypování',
    type: 'fill-blank',
    difficulty: 'medium',
    description: 'Doplň kód pro přetypování `double` na `int`.',
    lesson: {
      title: 'Přetypování (casting)',
      steps: [
        { text: '`double` pojme čísla jako 9.7, ale `int` jen celá čísla. Java tě nedovolí jednoduše napsat `int cele = cislo;` protože by se ztratila desetinná část — a to chce, abys to věděl.' },
        { text: 'Musíš Javě explicitně říct: "Vím, že přijdu o desetinnou část, a je mi to jedno." Dělá se to zápisem cílového typu v kulatých závorkách PŘED hodnotou. Tomuhle se říká "casting" (přetypování). Do pole napiš:', highlight: '(int)' },
        { text: 'Co se stane: Java ořízne desetinnou část — z 9.7 se stane 9. Pozor: NEzaokrouhluje! Ani 9.99 by se nestalo 10, ale 9. Prostě usekne vše za tečkou.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        double cislo = 9.7;
        int cele = ___1___ cislo;
        System.out.println(cele);
    }
}`,
    blanks: [
      { id: '1', placeholder: 'přetypování', answer: '\\(int\\)' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Explicitní přetypování se v Javě dělá zápisem cílového typu v závorce.' },
      { level: 2, text: 'Přetypování z double na int: `(int) hodnota`' },
      { level: 3, text: 'Řešení: `(int)`' },
    ],
  },
  {
    id: 8,
    sectionId: 1,
    title: 'Konstanty',
    type: 'write-code',
    difficulty: 'medium',
    description:
      'Vytvoř konstantu `PI` typu `double` s hodnotou 3.14159 a konstantu `MAX_POCET` typu `int` s hodnotou 100. Obě vypiš.',
    lesson: {
      title: 'Konstanty — hodnoty, které se nemění',
      steps: [
        { text: 'Normální proměnná se dá přepsat: `int x = 5; x = 10;` — to je OK. Ale někdy chceš hodnotu, která se NIKDY nesmí změnit (např. číslo pí). K tomu slouží klíčové slovo `final`.' },
        { text: '`final` napíšeš PŘED typ. Říká: "tato hodnota je konečná — po přiřazení ji už nikdo nemůže změnit." Kdybys pak napsal `PI = 3.0;`, Java by ohlásila chybu.', highlight: 'final double PI = 3.14159;' },
        { text: 'Konvence (pravidlo, které všichni dodržují): názvy konstant se píšou VELKÝMI PÍSMENY a slova se oddělují podtržítkem. Proč? Aby na první pohled bylo vidět, že je to konstanta.', highlight: 'final int MAX_POCET = 100;' },
        { text: 'Napiš oba řádky a pak je oba vypiš přes `System.out.println(...)`. Vše uvnitř main metody.' },
      ],
    },
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Tvůj kód zde
    }
}`,
    validation: [
      { type: 'regex', value: 'final\\s+double\\s+PI\\s*=\\s*3\\.14159', message: 'Použij `final double PI = 3.14159;`' },
      { type: 'regex', value: 'final\\s+int\\s+MAX_POCET\\s*=\\s*100', message: 'Použij `final int MAX_POCET = 100;`' },
      { type: 'contains', value: 'System.out.println', message: 'Vypiš konstanty pomocí `System.out.println`.' },
    ],
    hints: [
      { level: 1, text: 'Konstanty se v Javě označují klíčovým slovem `final`.' },
      { level: 2, text: 'Konvence: konstanty se píší VELKÝMI_PÍSMENY.' },
      { level: 3, text: 'Řešení:\n`final double PI = 3.14159;`\n`final int MAX_POCET = 100;`' },
    ],
  },

  // =====================================================
  // SECTION 2: Operátory (exercises 9-16)
  // =====================================================
  {
    id: 9,
    sectionId: 2,
    title: 'Aritmetické operátory',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň výrazy pro sčítání a násobení.',
    lesson: {
      title: 'Aritmetické operátory v Javě',
      steps: [
        { text: 'Operátor je symbol, který provádí operaci s hodnotami. Java používá matematické operátory podobně jako kalkulačka, ale s drobnými rozdíly v zápisu.' },
        { text: 'Sčítání: stejné jako v matematice.', highlight: '+' },
        { text: 'Odčítání: stejné jako v matematice.', highlight: '-' },
        { text: 'Násobení: na klávesnici není ×, tak Java používá hvězdičku.', highlight: '*' },
        { text: 'Dělení: na klávesnici není ÷, tak Java používá lomítko.', highlight: '/' },
        { text: 'Do prvního pole napiš `+` (sčítání) a do druhého `*` (násobení).' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 3;
        int soucet = a ___1___ b;
        int soucin = a ___2___ b;
        System.out.println(soucet);
        System.out.println(soucin);
    }
}`,
    blanks: [
      { id: '1', placeholder: 'operátor sčítání', answer: '\\+' },
      { id: '2', placeholder: 'operátor násobení', answer: '\\*' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Sčítání se dělá operátorem `+`.' },
      { level: 2, text: 'Násobení se dělá operátorem `*`.' },
      { level: 3, text: 'Řešení: `+` a `*`' },
    ],
  },
  {
    id: 10,
    sectionId: 2,
    title: 'Celočíselné dělení',
    type: 'predict-output',
    difficulty: 'easy',
    description: 'Co vypíše následující kód? Pozor na celočíselné dělení!',
    lesson: {
      title: 'Záludnost celočíselného dělení',
      steps: [
        { text: 'Když v Javě dělíš dvě celá čísla (int / int), výsledek je VŽDY celé číslo — desetinná část se zahodí.' },
        { text: 'Příklad: 7 / 2 v matematice = 3.5, ale v Javě s int = 3 (prostě se ořízne, nezaokrouhluje).' },
        { text: 'Přečti si kód a napiš, jaké číslo se vypíše.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int a = 7;
        int b = 2;
        System.out.println(a / b);
    }
}`,
    expectedOutput: '3',
    validation: [],
    hints: [
      { level: 1, text: 'Když dělíš dvě celá čísla (int), výsledek je také celé číslo.' },
      { level: 2, text: '7 / 2 = 3.5, ale int ořízne desetinnou část.' },
      { level: 3, text: 'Výstup: `3`' },
    ],
  },
  {
    id: 11,
    sectionId: 2,
    title: 'Operátor modulo',
    type: 'multiple-choice',
    difficulty: 'easy',
    description: 'Co je výsledek výrazu `10 % 3`?',
    lesson: {
      title: 'Operátor % (modulo)',
      steps: [
        { text: 'Operátor `%` vrací ZBYTEK po celočíselném dělení. Říká se mu modulo.' },
        { text: 'Příklad: 10 ÷ 3 = 3 a zbyde 1. Takže `10 % 3` = 1.' },
        { text: 'Další příklad: 15 % 4 = 3, protože 15 ÷ 4 = 3 se zbytkem 3.' },
        { text: 'Modulo se často používá k zjištění, jestli je číslo sudé: `cislo % 2 == 0` znamená sudé.' },
      ],
    },
    options: [
      { label: '3', value: '3' },
      { label: '1', value: '1' },
      { label: '0', value: '0' },
      { label: '3.33', value: '3.33' },
    ],
    correctOptions: ['1'],
    validation: [],
    hints: [
      { level: 1, text: 'Operátor `%` (modulo) vrací zbytek po celočíselném dělení.' },
      { level: 2, text: '10 ÷ 3 = 3 se zbytkem 1.' },
      { level: 3, text: 'Správná odpověď je `1`.' },
    ],
  },
  {
    id: 12,
    sectionId: 2,
    title: 'Inkrementace',
    type: 'predict-output',
    difficulty: 'medium',
    description: 'Co vypíše následující kód?',
    lesson: {
      title: 'Operátor ++ (inkrementace)',
      steps: [
        { text: '`x++` je zkratka pro `x = x + 1` — zvýší hodnotu o 1.' },
        { text: 'ALE pozor: `x++` (postfix) nejdřív POUŽIJE aktuální hodnotu, a TEPRVˇ POTOM ji zvýší.' },
        { text: 'Takže `System.out.println(x++)` vypíše STAROU hodnotu x, a teprve po výpisu se x zvýší.' },
        { text: 'Napiš oba řádky výstupu oddělené novým řádkem (Enter).' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int x = 5;
        System.out.println(x++);
        System.out.println(x);
    }
}`,
    expectedOutput: '5\n6',
    validation: [],
    hints: [
      { level: 1, text: '`x++` je postfixová inkrementace — nejdřív se použije hodnota, pak se zvýší.' },
      { level: 2, text: 'První println vypíše 5 (původní hodnota), pak se x zvýší na 6.' },
      { level: 3, text: 'Výstup:\n`5`\n`6`' },
    ],
  },
  {
    id: 13,
    sectionId: 2,
    title: 'Porovnávací operátory',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň porovnávací operátory.',
    lesson: {
      title: 'Porovnávání hodnot',
      steps: [
        { text: 'Porovnávací operátory porovnají dvě hodnoty a vrátí výsledek typu `boolean` — buď `true` (pravda) nebo `false` (nepravda). Výsledek můžeš uložit do proměnné typu boolean.' },
        { text: 'Pro "je a větší než b?" napiš do prvního pole:', highlight: '>' },
        { text: 'POZOR na rovnost! Jedno `=` v Javě znamená PŘIŘAZENÍ (ulož hodnotu). Pro POROVNÁNÍ rovnosti musíš napsat DVĚ rovnítka. To je nejčastější chyba začátečníků. Do druhého pole napiš:', highlight: '==' },
        { text: 'Všechny porovnávací operátory: `>` (větší), `<` (menší), `>=` (větší nebo rovno), `<=` (menší nebo rovno), `==` (rovná se), `!=` (nerovná se).' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 10;
        boolean jeVetsi = a ___1___ b;
        boolean jeRovno = a ___2___ b;
        System.out.println(jeVetsi);
        System.out.println(jeRovno);
    }
}`,
    blanks: [
      { id: '1', placeholder: 'větší než', answer: '>' },
      { id: '2', placeholder: 'rovno', answer: '==' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Pro porovnání "větší než" použij `>`.' },
      { level: 2, text: 'Pro porovnání rovnosti se v Javě používá `==` (dvě rovnítka).' },
      { level: 3, text: 'Řešení: `>` a `==`' },
    ],
  },
  {
    id: 14,
    sectionId: 2,
    title: 'Logické operátory',
    type: 'predict-output',
    difficulty: 'medium',
    description: 'Co vypíše následující kód?',
    lesson: {
      title: 'Logické operátory (AND, OR, NOT)',
      steps: [
        { text: '`&&` (AND) — vrátí true JEN když OBA výrazy jsou true. `true && false` = false.' },
        { text: '`||` (OR) — vrátí true když ALESPOŇ JEDEN je true. `true || false` = true.' },
        { text: '`!` (NOT) — otočí hodnotu. `!true` = false, `!false` = true.' },
        { text: 'Přečti kód a napiš 3 řádky výstupu (každý println vypíše jeden řádek).' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        boolean a = true;
        boolean b = false;
        System.out.println(a && b);
        System.out.println(a || b);
        System.out.println(!a);
    }
}`,
    expectedOutput: 'false\ntrue\nfalse',
    validation: [],
    hints: [
      { level: 1, text: '`&&` je logické AND — oba musí být true.' },
      { level: 2, text: '`||` je logické OR — alespoň jeden musí být true. `!` je negace.' },
      { level: 3, text: 'Výstup:\n`false`\n`true`\n`false`' },
    ],
  },
  {
    id: 15,
    sectionId: 2,
    title: 'Priorita operátorů',
    lesson: {
      title: 'V jakém pořadí Java vyhodnocuje operátory',
      steps: [
        { text: 'Stejně jako v matematice — nejdřív násobení/dělení, pak sčítání/odčítání. Závorky mají vždy přednost.' },
        { text: 'Po aritmetice přijdou porovnání (<, >, ==), a nakonec logické operátory (&& před ||).' },
        { text: 'Přetáhni operátory do správného pořadí od nejvyšší priority (nahoře) po nejnižší (dole).' },
      ],
    },
    type: 'order-code',
    difficulty: 'medium',
    description: 'Seřaď operátory od nejvyšší priority (vyhodnocuje se první) po nejnižší.',
    codeLines: [
      { id: 'a', text: '() — závorky' },
      { id: 'b', text: '* / % — násobení, dělení, modulo' },
      { id: 'c', text: '+ - — sčítání, odčítání' },
      { id: 'd', text: '< > <= >= — porovnání' },
      { id: 'e', text: '== != — rovnost' },
      { id: 'f', text: '&& — logické AND' },
      { id: 'g', text: '|| — logické OR' },
    ],
    correctOrder: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
    validation: [],
    hints: [
      { level: 1, text: 'Závorky mají vždy nejvyšší prioritu.' },
      { level: 2, text: 'Aritmetické operátory mají vyšší prioritu než porovnávací.' },
      { level: 3, text: 'Pořadí: závorky → * / % → + - → porovnání → rovnost → && → ||' },
    ],
  },
  {
    id: 16,
    sectionId: 2,
    title: 'Složený výraz',
    type: 'write-code',
    difficulty: 'medium',
    description:
      'Napiš kód, který vypočítá BMI. Deklaruj `double vaha = 75.0` a `double vyska = 1.80`, vypočítej BMI vzorcem `vaha / (vyska * vyska)` a výsledek vypiš.',
    lesson: {
      title: 'Jak sestavit výpočet',
      steps: [
        { text: 'Nejdřív deklaruj dvě proměnné typu double (desetinná čísla):', highlight: 'double vaha = 75.0;' },
        { text: 'A druhou:', highlight: 'double vyska = 1.80;' },
        { text: 'BMI se počítá jako váha dělená výškou na druhou. Závorky zajistí správné pořadí:', highlight: 'double bmi = vaha / (vyska * vyska);' },
        { text: 'Nakonec výsledek vypiš:', highlight: 'System.out.println(bmi);' },
      ],
    },
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Tvůj kód zde
    }
}`,
    validation: [
      { type: 'regex', value: 'double\\s+vaha\\s*=\\s*75\\.0', message: 'Deklaruj `double vaha = 75.0;`' },
      { type: 'regex', value: 'double\\s+vyska\\s*=\\s*1\\.80?', message: 'Deklaruj `double vyska = 1.80;`' },
      { type: 'regex', value: 'vaha\\s*/\\s*\\(\\s*vyska\\s*\\*\\s*vyska\\s*\\)', message: 'BMI se počítá jako `vaha / (vyska * vyska)`.' },
      { type: 'contains', value: 'System.out.println', message: 'Vypiš výsledek pomocí `System.out.println`.' },
    ],
    hints: [
      { level: 1, text: 'BMI = váha v kg dělená výškou v metrech na druhou.' },
      { level: 2, text: 'Nezapomeň na závorky: `vaha / (vyska * vyska)`' },
      { level: 3, text: 'Řešení:\n`double vaha = 75.0;`\n`double vyska = 1.80;`\n`double bmi = vaha / (vyska * vyska);`\n`System.out.println(bmi);`' },
    ],
  },

  // =====================================================
  // SECTION 3: Podmínky a cykly (exercises 17-24)
  // =====================================================
  {
    id: 17,
    sectionId: 3,
    title: 'První if',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň podmínku, která vypíše "Dospělý", pokud je věk 18 nebo více.',
    lesson: {
      title: 'Podmínka if — spusť kód jen když...',
      steps: [
        { text: 'Podmínka `if` říká: "proveď tento blok kódu JEN tehdy, když je podmínka pravdivá (true)".' },
        { text: 'Do prvního pole napiš klíčové slovo pro podmínku:', highlight: 'if' },
        { text: 'Podmínka se píše do kulatých závorek `()`. Chceme zkontrolovat, jestli je věk 18 nebo víc. Pro "větší nebo rovno" napiš do druhého pole:', highlight: '>=' },
        { text: 'Kód v složených závorkách `{ }` se spustí jen když je podmínka true.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int vek = 20;
        ___1___ (vek ___2___ 18) {
            System.out.println("Dospělý");
        }
    }
}`,
    blanks: [
      { id: '1', placeholder: 'klíčové slovo', answer: 'if' },
      { id: '2', placeholder: 'operátor', answer: '>=' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Podmíněný příkaz začíná klíčovým slovem `if`.' },
      { level: 2, text: 'Pro "větší nebo rovno" použij operátor `>=`.' },
      { level: 3, text: 'Řešení: `if` a `>=`' },
    ],
  },
  {
    id: 18,
    sectionId: 3,
    title: 'If-else',
    type: 'fix-bug',
    difficulty: 'easy',
    description: 'Kód má vypsat "Kladné" pro kladná čísla a "Záporné" pro záporná. Najdi a oprav chybu.',
    lesson: {
      title: 'If-else — buď/anebo',
      steps: [
        { text: '`if` spustí kód když je podmínka true. Ale co když chceš spustit JINÝ kód, když je false?' },
        { text: 'K tomu slouží `else` — píše se hned za uzavírací závorku `}` bloku if:', highlight: '} else {' },
        { text: 'V kódu je chyba — místo `else` je tam špatně napsáno `if`. Najdi chybný řádek a oprav ho na `else`.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int cislo = -5;
        if (cislo > 0) {
            System.out.println("Kladné");
        } if {
            System.out.println("Záporné");
        }
    }
}`,
    validation: [
      { type: 'contains', value: 'else', message: 'Chybí klíčové slovo `else` před druhým blokem.' },
      { type: 'regex', value: '\\}\\s*else\\s*\\{', message: 'Správný zápis je `} else {`.' },
    ],
    hints: [
      { level: 1, text: 'Podívej se na řádek za prvním uzavíracím `}`.' },
      { level: 2, text: 'Druhý blok by měl začínat `else`, ne dalším `if`.' },
      { level: 3, text: 'Řešení: Změň `} if {` na `} else {`.' },
    ],
  },
  {
    id: 19,
    sectionId: 3,
    title: 'Switch',
    type: 'write-code',
    difficulty: 'medium',
    description:
      'Napiš switch příkaz, který na základě proměnné `den` (int, 1-7) vypíše název dne. Pro 1 vypíše "Pondělí", pro 2 "Úterý", atd. Pro ostatní hodnoty vypíše "Neplatný den". Stačí implementovat dny 1-3 a default.',
    lesson: {
      title: 'Switch — výběr z více možností',
      steps: [
        { text: '`switch` je alternativa k řetězení if-else. Porovnává jednu proměnnou s více hodnotami.' },
        { text: 'Začni zápisem:', highlight: 'switch (den) {' },
        { text: 'Každá možnost se píše jako `case hodnota:`, pak kód, a na konci `break;`:', highlight: 'case 1: System.out.println("Pondělí"); break;' },
        { text: 'Pro ostatní hodnoty (když nic nesedí) přidej `default:`:', highlight: 'default: System.out.println("Neplatný den");' },
        { text: '`break;` je důležitý — bez něj by se provedl i následující case!' },
      ],
    },
    starterCode: `public class Main {
    public static void main(String[] args) {
        int den = 1;
        // Tvůj switch zde
    }
}`,
    validation: [
      { type: 'contains', value: 'switch', message: 'Použij příkaz `switch`.' },
      { type: 'contains', value: 'case 1', message: 'Přidej `case 1` pro pondělí.' },
      { type: 'contains', value: 'break', message: 'Nezapomeň na `break` po každém case.' },
      { type: 'contains', value: 'default', message: 'Přidej `default` pro neplatné hodnoty.' },
    ],
    hints: [
      { level: 1, text: 'Switch se píše jako: `switch (proměnná) { case hodnota: ... break; }`' },
      { level: 2, text: 'Každý case musí končit `break;`, jinak se provede i další case.' },
      { level: 3, text: 'Řešení:\n```\nswitch (den) {\n  case 1: System.out.println("Pondělí"); break;\n  case 2: System.out.println("Úterý"); break;\n  case 3: System.out.println("Středa"); break;\n  default: System.out.println("Neplatný den");\n}\n```' },
    ],
  },
  {
    id: 20,
    sectionId: 3,
    title: 'Ternární operátor',
    type: 'fill-blank',
    difficulty: 'medium',
    description: 'Doplň ternární operátor, který přiřadí "Sudé" nebo "Liché" podle hodnoty čísla.',
    lesson: {
      title: 'Ternární operátor — zkrácený if-else',
      steps: [
        { text: 'Ternární operátor je zkrácený zápis if-else na jeden řádek. Má tvar:', highlight: 'podmínka ? hodnotaTrue : hodnotaFalse' },
        { text: 'Za podmínku napiš otazník `?`, ten odděluje podmínku od "co se stane když true".' },
        { text: 'Dvojtečka `:` odděluje "co když true" od "co když false".' },
        { text: 'Do prvního pole napiš `?` a do druhého `:`.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int cislo = 4;
        String vysledek = (cislo % 2 == 0) ___1___ "Sudé" ___2___ "Liché";
        System.out.println(vysledek);
    }
}`,
    blanks: [
      { id: '1', placeholder: 'první část', answer: '\\?' },
      { id: '2', placeholder: 'druhá část', answer: ':' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Ternární operátor má tvar: `podmínka ? hodnotaTrue : hodnotaFalse`' },
      { level: 2, text: 'Za podmínkou je `?`, mezi hodnotami je `:`.' },
      { level: 3, text: 'Řešení: `?` a `:`' },
    ],
  },
  {
    id: 21,
    sectionId: 3,
    title: 'While cyklus',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň while cyklus, který vypíše čísla 1 až 5.',
    lesson: {
      title: 'Cyklus while — opakuj dokud...',
      steps: [
        { text: 'Cyklus `while` opakuje blok kódu, DOKUD je podmínka pravdivá. Když se podmínka stane false, cyklus skončí.' },
        { text: 'Do prvního pole napiš klíčové slovo:', highlight: 'while' },
        { text: 'Chceme opakovat dokud je i menší nebo rovno 5. Do druhého pole napiš:', highlight: '<=' },
        { text: '`i++` uvnitř cyklu zvýší i o 1 po každém průchodu. Bez toho by cyklus běžel navěky!' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        int i = 1;
        ___1___ (i ___2___ 5) {
            System.out.println(i);
            i++;
        }
    }
}`,
    blanks: [
      { id: '1', placeholder: 'klíčové slovo', answer: 'while' },
      { id: '2', placeholder: 'operátor', answer: '<=' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Cyklus while se opakuje, dokud je podmínka pravdivá.' },
      { level: 2, text: 'Chceme opakovat dokud `i` je menší nebo rovno 5.' },
      { level: 3, text: 'Řešení: `while` a `<=`' },
    ],
  },
  {
    id: 22,
    sectionId: 3,
    title: 'For cyklus',
    type: 'write-code',
    difficulty: 'easy',
    description: 'Napiš for cyklus, který vypíše čísla od 1 do 10.',
    lesson: {
      title: 'Cyklus for — opakuj přesně N-krát',
      steps: [
        { text: 'For cyklus má tři části v závorce oddělené středníky: start; podmínka; krok.' },
        { text: 'Celý zápis vypadá takto:', highlight: 'for (int i = 1; i <= 10; i++)' },
        { text: '`int i = 1` — začni od 1. `i <= 10` — opakuj dokud i je nejvýše 10. `i++` — po každém průchodu zvyš i o 1.' },
        { text: 'Uvnitř cyklu vypiš i:', highlight: 'System.out.println(i);' },
        { text: 'Napiš celý for cyklus místo komentáře v kódu.' },
      ],
    },
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Tvůj for cyklus zde
    }
}`,
    validation: [
      { type: 'regex', value: 'for\\s*\\(', message: 'Použij cyklus `for`.' },
      { type: 'contains', value: 'System.out.println', message: 'Vypiš čísla pomocí `System.out.println`.' },
      { type: 'regex', value: 'i\\s*<=\\s*10|i\\s*<\\s*11', message: 'Cyklus by měl jít do 10 (včetně).' },
    ],
    hints: [
      { level: 1, text: 'For cyklus: `for (int i = 1; i <= 10; i++)`' },
      { level: 2, text: 'Uvnitř cyklu vypiš hodnotu `i`.' },
      { level: 3, text: 'Řešení:\n```\nfor (int i = 1; i <= 10; i++) {\n    System.out.println(i);\n}\n```' },
    ],
  },
  {
    id: 23,
    sectionId: 3,
    title: 'Vnořené cykly',
    type: 'predict-output',
    difficulty: 'hard',
    description: 'Co vypíše následující kód?',
    code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 2; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.print(i * j + " ");
            }
            System.out.println();
        }
    }
}`,
    expectedOutput: '1 2 3 \n4 5 6',
    validation: [],
    hints: [
      { level: 1, text: 'Vnější cyklus: i = 1, 2. Vnitřní cyklus: j = 1, 2, 3.' },
      { level: 2, text: 'Pro i=1: 1*1=1, 1*2=2, 1*3=3. Pro i=2: 2*1=2, 2*2=4, 2*3=6.' },
      { level: 3, text: 'Výstup:\n`1 2 3 `\n`4 5 6`' },
    ],
  },
  {
    id: 24,
    sectionId: 3,
    title: 'Break a continue',
    type: 'multiple-choice',
    difficulty: 'medium',
    description: 'Co dělá příkaz `continue` uvnitř cyklu?',
    options: [
      { label: 'Ukončí celý cyklus', value: 'end' },
      { label: 'Přeskočí zbytek aktuální iterace a pokračuje další', value: 'skip' },
      { label: 'Ukončí celý program', value: 'exit' },
      { label: 'Pokračuje v běhu bez jakéhokoli efektu', value: 'nothing' },
    ],
    correctOptions: ['skip'],
    validation: [],
    hints: [
      { level: 1, text: '`break` ukončí cyklus. `continue` dělá něco jiného.' },
      { level: 2, text: '`continue` říká: přeskoč zbytek těla cyklu a jdi na další iteraci.' },
      { level: 3, text: 'Správná odpověď: Přeskočí zbytek aktuální iterace a pokračuje další.' },
    ],
  },

  // =====================================================
  // SECTION 4: Třídy a objekty (exercises 25-32)
  // =====================================================
  {
    id: 25,
    sectionId: 4,
    title: 'První třída',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň definici třídy `Pes` s atributem `jmeno` typu String.',
    lesson: {
      title: 'Co je třída (class)',
      steps: [
        { text: 'Třída je šablona (plán, recept) pro vytváření objektů. Jako formulář — formulář popisuje, jaká pole vyplnit, ale sám o sobě není vyplněný. Třída Pes říká "každý pes má jméno", ale konkrétní pes Rex je až objekt.' },
        { text: '`class` je klíčové slovo, které říká Javě: "definuji novou třídu." Do prvního pole napiš:', highlight: 'class' },
        { text: 'Třída obsahuje ATRIBUTY — to jsou data (vlastnosti), které si objekt pamatuje. Pes má jméno, to je jeho atribut. Atribut by měl být `private` — to znamená, že se k němu dá přistoupit JEN zevnitř třídy. Zvenčí ho nikdo nemůže přímo měnit. Do druhého pole napiš:', highlight: 'private' },
        { text: 'Proč `private`? Představ si, že máš atribut `vek`. Bez private by kdokoli mohl napsat `pes.vek = -5`, což nedává smysl. S private ho chrání a přístup se řídí přes metody (getter/setter), které uvidíš později.' },
      ],
    },
    code: `public ___1___ Pes {
    ___2___ String jmeno;
}`,
    blanks: [
      { id: '1', placeholder: 'klíčové slovo', answer: 'class' },
      { id: '2', placeholder: 'modifikátor přístupu', answer: 'private|public|protected' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Třídy se definují klíčovým slovem `class`.' },
      { level: 2, text: 'Atributy by měly být `private` pro zapouzdření.' },
      { level: 3, text: 'Řešení: `class` a `private`' },
    ],
  },
  {
    id: 26,
    sectionId: 4,
    title: 'Konstruktor',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň konstruktor třídy `Pes`, který nastaví jméno.',
    lesson: {
      title: 'Konstruktor — jak se objekt vytváří',
      steps: [
        { text: 'Konstruktor je speciální metoda, která se zavolá automaticky při vytváření nového objektu. Když napíšeš `new Pes("Rex")`, Java zavolá konstruktor a předá mu text "Rex".' },
        { text: 'Konstruktor má VŽDY přesně stejný název jako třída (i velká/malá písmena). Třída se jmenuje Pes, tak konstruktor je taky Pes. Do prvního pole napiš:', highlight: 'Pes' },
        { text: 'V závorce konstruktoru jsou parametry — data, která mu předáš při vytváření objektu. Parametr `jmeno` je typu String (text). Do druhého pole napiš:', highlight: 'String' },
        { text: '`this.jmeno = jmeno` — tady `this.jmeno` znamená "atribut jmeno TÉTO třídy" a samotné `jmeno` je parametr, který přišel zvenčí. `this.` rozlišuje atribut od parametru, když se jmenují stejně.' },
      ],
    },
    code: `public class Pes {
    private String jmeno;

    public ___1___(___2___ jmeno) {
        this.jmeno = jmeno;
    }
}`,
    blanks: [
      { id: '1', placeholder: 'název konstruktoru', answer: 'Pes' },
      { id: '2', placeholder: 'typ parametru', answer: 'String' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Konstruktor má stejné jméno jako třída.' },
      { level: 2, text: 'Parametr `jmeno` je typu String.' },
      { level: 3, text: 'Řešení: `Pes` a `String`' },
    ],
  },
  {
    id: 27,
    sectionId: 4,
    title: 'Gettery a settery',
    type: 'write-code',
    difficulty: 'medium',
    description:
      'Napiš getter a setter pro atribut `vek` (int) ve třídě `Osoba`. Setter by měl kontrolovat, že věk není záporný.',
    lesson: {
      title: 'Getter a setter — přístup k private atributům',
      steps: [
        { text: 'Atributy jsou `private` — zvenčí se k nim nedá přímo přistoupit. Řešením jsou dvě veřejné (`public`) metody: getter pro ČTENÍ hodnoty, setter pro ZÁPIS hodnoty.' },
        { text: 'Getter VRACÍ hodnotu atributu. `public` znamená veřejně přístupná, `int` je návratový typ (vek je číslo), `getVek()` je název (konvence: get + název atributu s velkým písmenem). `return` vrátí hodnotu ven z metody.', highlight: 'public int getVek() { return this.vek; }' },
        { text: 'Setter NASTAVUJE hodnotu. `void` znamená "nevrací nic" — setter jen přijme hodnotu a uloží ji. Bonus: v setteru můžeš přidat kontrolu — např. věk nesmí být záporný.', highlight: 'public void setVek(int vek) { if (vek >= 0) { this.vek = vek; } }' },
        { text: 'Napiš obě metody dovnitř třídy Osoba.' },
      ],
    },
    starterCode: `public class Osoba {
    private int vek;

    // Napiš getter a setter zde
}`,
    validation: [
      { type: 'regex', value: 'public\\s+int\\s+getVek\\s*\\(\\)', message: 'Getter musí být `public int getVek()`.' },
      { type: 'regex', value: 'public\\s+void\\s+setVek\\s*\\(\\s*int', message: 'Setter musí být `public void setVek(int ...)`.' },
      { type: 'contains', value: 'this.vek', message: 'Použij `this.vek` pro přístup k atributu.' },
    ],
    hints: [
      { level: 1, text: 'Getter vrací hodnotu atributu: `public int getVek() { return this.vek; }`' },
      { level: 2, text: 'Setter nastavuje hodnotu: `public void setVek(int vek) { ... }`' },
      { level: 3, text: 'Řešení:\n```\npublic int getVek() { return this.vek; }\npublic void setVek(int vek) {\n    if (vek >= 0) { this.vek = vek; }\n}\n```' },
    ],
  },
  {
    id: 28,
    sectionId: 4,
    title: 'Vytvoření objektu',
    type: 'fix-bug',
    difficulty: 'easy',
    description: 'Kód se snaží vytvořit objekt třídy Pes, ale obsahuje chybu. Oprav ji.',
    lesson: {
      title: 'Vytváření objektů — klíčové slovo new',
      steps: [
        { text: 'Objekt se vytváří ze třídy pomocí klíčového slova `new`. Třída je recept, objekt je hotový dort.' },
        { text: 'Správný zápis pro vytvoření objektu:', highlight: 'Pes mujPes = new Pes("Rex");' },
        { text: 'V kódu chybí jedno důležité slovo. Najdi ho a přidej ho na správné místo.' },
      ],
    },
    code: `public class Main {
    public static void main(String[] args) {
        Pes mujPes = Pes("Rex");
        System.out.println(mujPes);
    }
}`,
    validation: [
      { type: 'contains', value: 'new Pes', message: 'Pro vytvoření objektu musíš použít klíčové slovo `new`.' },
      { type: 'regex', value: 'new\\s+Pes\\s*\\(', message: 'Správný zápis: `new Pes("Rex")`.' },
    ],
    hints: [
      { level: 1, text: 'Pro vytvoření nového objektu v Javě potřebuješ speciální klíčové slovo.' },
      { level: 2, text: 'Klíčové slovo `new` vytváří novou instanci třídy.' },
      { level: 3, text: 'Řešení: Přidej `new` → `Pes mujPes = new Pes("Rex");`' },
    ],
  },
  {
    id: 29,
    sectionId: 4,
    title: 'Více objektů',
    type: 'predict-output',
    difficulty: 'medium',
    description: 'Co vypíše následující kód?',
    code: `public class Pocitadlo {
    private int hodnota;

    public Pocitadlo(int start) {
        this.hodnota = start;
    }

    public void zvys() {
        this.hodnota++;
    }

    public int getHodnota() {
        return this.hodnota;
    }
}

// V main:
Pocitadlo a = new Pocitadlo(0);
Pocitadlo b = new Pocitadlo(10);
a.zvys();
a.zvys();
b.zvys();
System.out.println(a.getHodnota() + " " + b.getHodnota());`,
    expectedOutput: '2 11',
    validation: [],
    hints: [
      { level: 1, text: 'Každý objekt má svou vlastní kopii atributů.' },
      { level: 2, text: '`a` začíná na 0, zvýší se 2×. `b` začíná na 10, zvýší se 1×.' },
      { level: 3, text: 'Výstup: `2 11`' },
    ],
  },
  {
    id: 30,
    sectionId: 4,
    title: 'toString metoda',
    type: 'write-code',
    difficulty: 'medium',
    description: 'Napiš metodu `toString()` pro třídu `Kniha`, která vrátí text ve formátu "Název (Autor)".',
    starterCode: `public class Kniha {
    private String nazev;
    private String autor;

    public Kniha(String nazev, String autor) {
        this.nazev = nazev;
        this.autor = autor;
    }

    // Napiš toString metodu zde
}`,
    validation: [
      { type: 'regex', value: 'public\\s+String\\s+toString\\s*\\(\\)', message: 'Metoda musí být `public String toString()`.' },
      { type: 'contains', value: 'return', message: 'Metoda toString musí vracet String.' },
      { type: 'regex', value: 'nazev.*autor|this\\.nazev.*this\\.autor', message: 'Vrať formát obsahující název a autora.' },
    ],
    hints: [
      { level: 1, text: 'toString() je metoda, která vrací textovou reprezentaci objektu.' },
      { level: 2, text: 'Přepiš ji pomocí `@Override` a vrať spojení atributů.' },
      { level: 3, text: 'Řešení:\n```\n@Override\npublic String toString() {\n    return nazev + " (" + autor + ")";\n}\n```' },
    ],
  },
  {
    id: 31,
    sectionId: 4,
    title: 'This klíčové slovo',
    type: 'multiple-choice',
    difficulty: 'easy',
    description: 'Co znamená klíčové slovo `this` v Javě?',
    options: [
      { label: 'Odkaz na aktuální instanci (objekt) třídy', value: 'current' },
      { label: 'Odkaz na nadřazenou třídu', value: 'parent' },
      { label: 'Odkaz na statickou metodu', value: 'static' },
      { label: 'Odkaz na hlavní metodu programu', value: 'main' },
    ],
    correctOptions: ['current'],
    validation: [],
    hints: [
      { level: 1, text: '`this` se používá uvnitř metod instance.' },
      { level: 2, text: '`this.atribut` odkazuje na atribut aktuálního objektu.' },
      { level: 3, text: 'Správná odpověď: Odkaz na aktuální instanci (objekt) třídy.' },
    ],
  },
  {
    id: 32,
    sectionId: 4,
    title: 'Zapouzdření',
    type: 'order-code',
    difficulty: 'medium',
    description: 'Seřaď kroky pro správné zapouzdření atributu v třídě od prvního po poslední.',
    codeLines: [
      { id: 'a', text: 'Deklaruj atribut jako private' },
      { id: 'b', text: 'Vytvoř public getter metodu' },
      { id: 'c', text: 'Vytvoř public setter metodu s validací' },
      { id: 'd', text: 'Použij getter/setter v jiných třídách pro přístup' },
    ],
    correctOrder: ['a', 'b', 'c', 'd'],
    validation: [],
    hints: [
      { level: 1, text: 'Zapouzdření začíná skrytím dat — atribut musí být private.' },
      { level: 2, text: 'Po skrytí dat poskytneš přístup přes getter a setter.' },
      { level: 3, text: 'Pořadí: private atribut → getter → setter → použití zvenčí' },
    ],
  },

  // =====================================================
  // SECTION 5: Metody (exercises 33-40)
  // =====================================================
  {
    id: 33,
    sectionId: 5,
    title: 'Metoda bez parametrů',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň definici metody `pozdrav`, která vypíše "Ahoj!".',
    lesson: {
      title: 'Co je metoda',
      steps: [
        { text: 'Metoda je pojmenovaný blok kódu, který můžeš volat opakovaně. Jako tlačítko — zmáčkneš ho a provede se akce.' },
        { text: 'Každá metoda má návratový typ — říká, co metoda vrací. Když nic nevrací, napíše se:', highlight: 'void' },
        { text: 'Do prvního pole napiš `void` — metoda pozdrav jen vypisuje text, nic nevrací.' },
        { text: 'Metodu zavoláš jejím jménem s kulatými závorkami. Do druhého pole napiš:', highlight: 'pozdrav()' },
      ],
    },
    code: `public class Main {
    public static ___1___ pozdrav() {
        System.out.println("Ahoj!");
    }

    public static void main(String[] args) {
        ___2___;
    }
}`,
    blanks: [
      { id: '1', placeholder: 'návratový typ', answer: 'void' },
      { id: '2', placeholder: 'volání metody', answer: 'pozdrav\\(\\)' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Metoda, která nic nevrací, má návratový typ `void`.' },
      { level: 2, text: 'Metodu voláš jejím jménem s prázdnými závorkami: `nazev()`.' },
      { level: 3, text: 'Řešení: `void` a `pozdrav()`' },
    ],
  },
  {
    id: 34,
    sectionId: 5,
    title: 'Metoda s parametry',
    type: 'write-code',
    difficulty: 'easy',
    description: 'Napiš statickou metodu `secti`, která přijme dva int parametry a vrátí jejich součet.',
    lesson: {
      title: 'Metoda s parametry a návratovou hodnotou',
      steps: [
        { text: 'Metoda může přijímat vstupní data (parametry) a vracet výsledek.' },
        { text: 'Když metoda VRACÍ hodnotu, místo `void` napíšeš typ, který vrací (tady `int`):', highlight: 'public static int secti(int a, int b)' },
        { text: 'Uvnitř metody výsledek vrátíš příkazem `return`:', highlight: 'return a + b;' },
        { text: 'Napiš celou metodu nad metodu main (místo komentáře).' },
      ],
    },
    starterCode: `public class Main {
    // Napiš metodu secti zde

    public static void main(String[] args) {
        System.out.println(secti(3, 5));
    }
}`,
    validation: [
      { type: 'regex', value: 'public\\s+static\\s+int\\s+secti\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Metoda musí být `public static int secti(int a, int b)`.' },
      { type: 'contains', value: 'return', message: 'Metoda musí vracet výsledek pomocí `return`.' },
    ],
    hints: [
      { level: 1, text: 'Metoda, která vrací číslo, má návratový typ `int`.' },
      { level: 2, text: 'Parametry se píší jako `(int a, int b)` a výsledek vrátíš `return a + b;`.' },
      { level: 3, text: 'Řešení:\n```\npublic static int secti(int a, int b) {\n    return a + b;\n}\n```' },
    ],
  },
  {
    id: 35,
    sectionId: 5,
    title: 'Návratová hodnota',
    type: 'fix-bug',
    difficulty: 'medium',
    description: 'Metoda by měla vracet absolutní hodnotu čísla, ale obsahuje chybu. Oprav ji.',
    lesson: {
      title: 'Metoda musí vracet hodnotu vždy',
      steps: [
        { text: 'Když má metoda návratový typ (např. `int`), MUSÍ vracet hodnotu ve VŠECH možných případech.' },
        { text: 'V kódu metoda vrací hodnotu jen když je číslo záporné (v if bloku). Co ale když je kladné? Java to nezkompiluje.' },
        { text: 'Řešení: přidej `return cislo;` pro případ, kdy číslo NENÍ záporné (za if blok nebo v else bloku).' },
      ],
    },
    code: `public class Main {
    public static int absolutniHodnota(int cislo) {
        if (cislo < 0) {
            return -cislo;
        }
    }

    public static void main(String[] args) {
        System.out.println(absolutniHodnota(-5));
        System.out.println(absolutniHodnota(3));
    }
}`,
    validation: [
      { type: 'regex', value: 'return\\s+cislo|return\\s+-cislo[\\s\\S]*return\\s+cislo', message: 'Metoda musí vracet hodnotu ve všech větvích — přidej `return cislo;` pro kladná čísla.' },
      { type: 'regex', value: 'return\\s+-cislo', message: 'Zachovej `return -cislo;` pro záporná čísla.' },
    ],
    hints: [
      { level: 1, text: 'Java vyžaduje, aby metoda s návratovým typem vracela hodnotu ve VŠECH případech.' },
      { level: 2, text: 'Co se stane, když `cislo` není záporné? Chybí `return`.' },
      { level: 3, text: 'Řešení: Přidej `return cislo;` za if blok (nebo v else bloku).' },
    ],
  },
  {
    id: 36,
    sectionId: 5,
    title: 'Přetěžování metod',
    type: 'multiple-choice',
    difficulty: 'medium',
    description: 'Co je přetěžování metod (method overloading) v Javě?',
    options: [
      { label: 'Více metod se stejným názvem, ale různými parametry', value: 'params' },
      { label: 'Více metod se stejným názvem i parametry', value: 'same' },
      { label: 'Přepsání metody z nadřazené třídy', value: 'override' },
      { label: 'Volání metody uvnitř sebe sama', value: 'recursion' },
    ],
    correctOptions: ['params'],
    validation: [],
    hints: [
      { level: 1, text: 'Přetěžování (overloading) není totéž co přepisování (overriding).' },
      { level: 2, text: 'Jde o více verzí stejné metody s různým počtem nebo typy parametrů.' },
      { level: 3, text: 'Správná odpověď: Více metod se stejným názvem, ale různými parametry.' },
    ],
  },
  {
    id: 37,
    sectionId: 5,
    title: 'Statické metody',
    type: 'fill-blank',
    difficulty: 'easy',
    description: 'Doplň klíčové slovo, aby metoda byla statická.',
    lesson: {
      title: 'Statické metody — volání bez objektu',
      steps: [
        { text: 'Normální metoda potřebuje objekt: `objekt.metoda()`. Statická metoda patří TŘÍDĚ, ne objektu.' },
        { text: 'Dělá se klíčovým slovem `static` — do prvního pole napiš:', highlight: 'static' },
        { text: 'Statická metoda se volá názvem třídy. Do druhého pole napiš název třídy:', highlight: 'Matematika' },
      ],
    },
    code: `public class Matematika {
    public ___1___ double pi() {
        return 3.14159;
    }

    public static void main(String[] args) {
        System.out.println(___2___.pi());
    }
}`,
    blanks: [
      { id: '1', placeholder: 'modifikátor', answer: 'static' },
      { id: '2', placeholder: 'název třídy', answer: 'Matematika' },
    ],
    validation: [],
    hints: [
      { level: 1, text: 'Statická metoda se volá na třídě, ne na instanci.' },
      { level: 2, text: 'Klíčové slovo `static` dělá metodu statickou. Volá se `Třída.metoda()`.' },
      { level: 3, text: 'Řešení: `static` a `Matematika`' },
    ],
  },
  {
    id: 38,
    sectionId: 5,
    title: 'Void vs return',
    type: 'predict-output',
    difficulty: 'medium',
    description: 'Co vypíše následující kód?',
    code: `public class Main {
    public static int dvojnasobek(int x) {
        return x * 2;
    }

    public static void vypisDvojnasobek(int x) {
        System.out.println("Dvojnásobek: " + dvojnasobek(x));
    }

    public static void main(String[] args) {
        vypisDvojnasobek(7);
    }
}`,
    expectedOutput: 'Dvojnásobek: 14',
    validation: [],
    hints: [
      { level: 1, text: '`vypisDvojnasobek(7)` volá `dvojnasobek(7)` uvnitř.' },
      { level: 2, text: '`dvojnasobek(7)` vrací 14. Pak se spojí s textem.' },
      { level: 3, text: 'Výstup: `Dvojnásobek: 14`' },
    ],
  },
  {
    id: 39,
    sectionId: 5,
    title: 'Volání metod',
    type: 'order-code',
    difficulty: 'medium',
    description: 'Seřaď kroky, jak Java zpracuje volání metody `int vysledek = secti(3, 5);`.',
    codeLines: [
      { id: 'a', text: 'Najdi definici metody secti' },
      { id: 'b', text: 'Předej hodnoty 3 a 5 jako parametry' },
      { id: 'c', text: 'Vykonej tělo metody' },
      { id: 'd', text: 'Vrať výsledek příkazem return' },
      { id: 'e', text: 'Přiřaď vrácenou hodnotu do proměnné vysledek' },
    ],
    correctOrder: ['a', 'b', 'c', 'd', 'e'],
    validation: [],
    hints: [
      { level: 1, text: 'Java nejdřív najde metodu, pak předá parametry.' },
      { level: 2, text: 'Po vykonání těla se vrátí výsledek a přiřadí do proměnné.' },
      { level: 3, text: 'Pořadí: najdi → předej parametry → vykonej → return → přiřaď' },
    ],
  },
  {
    id: 40,
    sectionId: 5,
    title: 'Řetězení metod',
    type: 'write-code',
    difficulty: 'hard',
    description: 'Napiš třídu `StringBuilder2` (nepoužívej vestavěný StringBuilder) s metodami `pridej(String text)` a `pipiš(String text)`, které vrací `this` pro řetězení. Přidej metodu `toString()` pro výpis.',
    starterCode: `public class StringBuilder2 {
    private String obsah = "";

    // Napiš metody pridej, pripis a toString
}`,
    validation: [
      { type: 'regex', value: 'public\\s+StringBuilder2\\s+pridej', message: 'Metoda `pridej` musí vracet `StringBuilder2`.' },
      { type: 'contains', value: 'return this', message: 'Pro řetězení metod musíš vrátit `this`.' },
      { type: 'regex', value: 'public\\s+String\\s+toString', message: 'Přidej metodu `toString()`.' },
    ],
    hints: [
      { level: 1, text: 'Řetězení metod funguje tak, že každá metoda vrací `this` (aktuální objekt).' },
      { level: 2, text: 'Metoda `pridej` přidá text na začátek, `pripis` na konec.' },
      { level: 3, text: 'Řešení:\n```\npublic StringBuilder2 pridej(String text) {\n    this.obsah = text + this.obsah;\n    return this;\n}\npublic StringBuilder2 pripis(String text) {\n    this.obsah = this.obsah + text;\n    return this;\n}\npublic String toString() { return this.obsah; }\n```' },
    ],
  },

  // =====================================================
  // SECTION 6: Boss Level — Mini projekt (exercises 41-44)
  // =====================================================
  {
    id: 41,
    sectionId: 6,
    title: 'Třída Student',
    type: 'write-code',
    difficulty: 'hard',
    description:
      'Napiš kompletní třídu `Student` s atributy `jmeno` (String) a `prumer` (double). Třída musí mít: konstruktor, getter pro oba atributy, metodu `jeVyborny()` (vrací true pokud prumer < 1.5), a toString ve formátu "Jméno (průměr: X.X)".',
    lesson: {
      title: 'Stavba kompletní třídy — krok po kroku',
      steps: [
        { text: 'Začni deklarací třídy a private atributů:', highlight: 'public class Student { private String jmeno; private double prumer; }' },
        { text: 'Přidej konstruktor, který přijímá oba parametry a uloží je přes `this.`' },
        { text: 'Přidej gettery: `public String getJmeno()` a `public double getPrumer()`' },
        { text: 'Přidej metodu `public boolean jeVyborny()` — ta vrátí `return prumer < 1.5;`' },
        { text: 'Nakonec přidej `public String toString()` — ta vrátí formátovaný text o studentovi.' },
      ],
    },
    starterCode: `// Napiš celou třídu Student`,
    validation: [
      { type: 'regex', value: 'class\\s+Student', message: 'Vytvoř třídu `Student`.' },
      { type: 'regex', value: 'private\\s+String\\s+jmeno', message: 'Přidej private atribut `jmeno` typu String.' },
      { type: 'regex', value: 'private\\s+double\\s+prumer', message: 'Přidej private atribut `prumer` typu double.' },
      { type: 'regex', value: 'public\\s+Student\\s*\\(', message: 'Přidej konstruktor.' },
      { type: 'regex', value: 'boolean\\s+jeVyborny', message: 'Přidej metodu `jeVyborny()` vracející boolean.' },
      { type: 'regex', value: 'prumer\\s*<\\s*1\\.5|prumer\\s*<=\\s*1\\.49', message: 'jeVyborny: průměr musí být menší než 1.5.' },
      { type: 'contains', value: 'toString', message: 'Přidej metodu toString.' },
    ],
    hints: [
      { level: 1, text: 'Začni s deklarací třídy a private atributů.' },
      { level: 2, text: 'Konstruktor nastaví oba atributy. jeVyborny() porovná průměr s 1.5.' },
      { level: 3, text: 'Řešení:\n```\npublic class Student {\n    private String jmeno;\n    private double prumer;\n    \n    public Student(String jmeno, double prumer) {\n        this.jmeno = jmeno;\n        this.prumer = prumer;\n    }\n    \n    public String getJmeno() { return jmeno; }\n    public double getPrumer() { return prumer; }\n    \n    public boolean jeVyborny() { return prumer < 1.5; }\n    \n    public String toString() {\n        return jmeno + " (průměr: " + prumer + ")";\n    }\n}\n```' },
    ],
  },
  {
    id: 42,
    sectionId: 6,
    title: 'Třída Katalog',
    type: 'write-code',
    difficulty: 'hard',
    description:
      'Napiš třídu `Katalog` s ArrayList<String> pro ukládání knih. Implementuj metody: `pridejKnihu(String nazev)`, `odeberKnihu(String nazev)`, `pocetKnih()` a `vypisKnihy()`.',
    lesson: {
      title: 'ArrayList — dynamický seznam',
      steps: [
        { text: 'ArrayList je seznam, který může růst a zmenšovat se. Na rozdíl od pole nemusíš říct velikost předem.' },
        { text: 'Deklarace seznamu Stringů:', highlight: 'private ArrayList<String> knihy = new ArrayList<>();' },
        { text: 'Přidání prvku: `knihy.add(nazev)`. Odebrání: `knihy.remove(nazev)`. Počet: `knihy.size()`.' },
        { text: 'Pro výpis všech knih použij for-each cyklus:', highlight: 'for (String k : knihy) { System.out.println(k); }' },
      ],
    },
    starterCode: `import java.util.ArrayList;

// Napiš třídu Katalog`,
    validation: [
      { type: 'regex', value: 'class\\s+Katalog', message: 'Vytvoř třídu `Katalog`.' },
      { type: 'regex', value: 'ArrayList\\s*<\\s*String\\s*>', message: 'Použij `ArrayList<String>` pro uložení knih.' },
      { type: 'regex', value: 'void\\s+pridejKnihu|pridejKnihu\\s*\\(\\s*String', message: 'Přidej metodu `pridejKnihu(String nazev)`.' },
      { type: 'regex', value: 'void\\s+odeberKnihu|odeberKnihu\\s*\\(\\s*String', message: 'Přidej metodu `odeberKnihu(String nazev)`.' },
      { type: 'regex', value: 'int\\s+pocetKnih|pocetKnih\\s*\\(\\s*\\)', message: 'Přidej metodu `pocetKnih()`.' },
      { type: 'contains', value: '.add(', message: 'Použij `.add()` pro přidání knihy.' },
      { type: 'contains', value: '.remove(', message: 'Použij `.remove()` pro odebrání knihy.' },
    ],
    hints: [
      { level: 1, text: 'ArrayList je dynamický seznam — přidáváš `.add()`, odebíráš `.remove()`.' },
      { level: 2, text: 'Počet prvků zjistíš `.size()`, výpis provedeš for-each cyklem.' },
      { level: 3, text: 'Řešení:\n```\npublic class Katalog {\n    private ArrayList<String> knihy = new ArrayList<>();\n    \n    public void pridejKnihu(String nazev) { knihy.add(nazev); }\n    public void odeberKnihu(String nazev) { knihy.remove(nazev); }\n    public int pocetKnih() { return knihy.size(); }\n    public void vypisKnihy() {\n        for (String k : knihy) System.out.println(k);\n    }\n}\n```' },
    ],
  },
  {
    id: 43,
    sectionId: 6,
    title: 'Najdi všechny chyby',
    type: 'fix-bug',
    difficulty: 'hard',
    description:
      'Následující kód obsahuje 4 chyby. Najdi je všechny a oprav.',
    lesson: {
      title: 'Na co si dát pozor',
      steps: [
        { text: 'Každý příkaz musí končit středníkem `;`. Zkontroluj konce řádků.' },
        { text: 'Metoda se definuje se závorkami `()` za názvem — i když nemá parametry.' },
        { text: 'Objekt se vytváří klíčovým slovem `new`.' },
        { text: 'V kódu jsou 4 chyby tohoto typu. Najdi a oprav je všechny.' },
      ],
    },
    code: `public class Kalkulacka {
    private int vysledek;

    public Kalkulacka() {
        this.vysledek = 0
    }

    public void pricti(int cislo) {
        vysledek = vysledek + cislo;
    }

    public void odecti(int cislo) {
        vysledek = vysledek - cislo
    }

    public int getVysledek {
        return this.vysledek;
    }

    public static void main(String[] args) {
        Kalkulacka k = Kalkulacka();
        k.pricti(10);
        k.odecti(3);
        System.out.println(k.getVysledek());
    }
}`,
    validation: [
      { type: 'regex', value: 'this\\.vysledek\\s*=\\s*0\\s*;', message: 'Chybí středník za `this.vysledek = 0`.' },
      { type: 'regex', value: 'vysledek\\s*-\\s*cislo\\s*;', message: 'Chybí středník za `vysledek = vysledek - cislo`.' },
      { type: 'regex', value: 'getVysledek\\s*\\(\\s*\\)', message: 'Metoda `getVysledek` potřebuje závorky `()`.' },
      { type: 'contains', value: 'new Kalkulacka()', message: 'Chybí klíčové slovo `new` při vytváření objektu.' },
    ],
    hints: [
      { level: 1, text: 'Podívej se pozorně na konce řádků — chybí středníky?' },
      { level: 2, text: '1) Chybí středník v konstruktoru. 2) Chybí středník v odecti. 3) getVysledek chybí závorky. 4) Chybí `new`.' },
      { level: 3, text: 'Opravy:\n1. `this.vysledek = 0;`\n2. `vysledek = vysledek - cislo;`\n3. `public int getVysledek()`\n4. `Kalkulacka k = new Kalkulacka();`' },
    ],
  },
  {
    id: 44,
    sectionId: 6,
    title: 'Postav program',
    type: 'order-code',
    difficulty: 'hard',
    description:
      'Seřaď řádky kódu tak, aby vznikl funkční program, který vytvoří objekt Student, nastaví jeho jméno a vypíše ho.',
    codeLines: [
      { id: 'a', text: 'public class Main {' },
      { id: 'b', text: '    public static void main(String[] args) {' },
      { id: 'c', text: '        Student s = new Student("Jan", 1.2);' },
      { id: 'd', text: '        System.out.println(s.getJmeno());' },
      { id: 'e', text: '        System.out.println(s.jeVyborny());' },
      { id: 'f', text: '    }' },
      { id: 'g', text: '}' },
    ],
    correctOrder: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
    validation: [],
    hints: [
      { level: 1, text: 'Program začíná deklarací třídy a metody main.' },
      { level: 2, text: 'Nejdřív vytvoř objekt, pak s ním pracuj.' },
      { level: 3, text: 'Pořadí: class → main → new Student → výpisy → uzavření závorek' },
    ],
  },
];

export function getExercise(id: number): Exercise | undefined {
  return exercises.find((e) => e.id === id);
}

export function getExercisesForSection(sectionId: number): Exercise[] {
  return exercises.filter((e) => e.sectionId === sectionId);
}

export function getSection(id: number): Section | undefined {
  return sections.find((s) => s.id === id);
}

export function getNextExercise(currentId: number): Exercise | undefined {
  const idx = exercises.findIndex((e) => e.id === currentId);
  return idx >= 0 && idx < exercises.length - 1 ? exercises[idx + 1] : undefined;
}

export function getPrevExercise(currentId: number): Exercise | undefined {
  const idx = exercises.findIndex((e) => e.id === currentId);
  return idx > 0 ? exercises[idx - 1] : undefined;
}
