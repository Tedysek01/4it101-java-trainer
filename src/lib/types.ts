export type ExerciseType =
  | 'fill-blank'
  | 'multiple-choice'
  | 'fix-bug'
  | 'write-code'
  | 'predict-output'
  | 'order-code';

export interface ValidationRule {
  type: 'regex' | 'contains' | 'not-contains' | 'exact' | 'order';
  value: string | string[];
  message: string; // Czech feedback on failure
}

export interface Hint {
  level: 1 | 2 | 3;
  text: string;
}

export interface BlankDefinition {
  id: string;
  placeholder: string;
  answer: string; // regex pattern
}

export interface LessonStep {
  text: string; // Explanation in Czech
  highlight?: string; // Code snippet to highlight (shown in monospace)
}

export interface Lesson {
  title: string; // e.g. "Jak funguje Java program"
  steps: LessonStep[]; // Step-by-step guidance
  summary?: string; // Short recap before the exercise
}

export interface Exercise {
  id: number;
  sectionId: number;
  title: string;
  type: ExerciseType;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string; // Czech instructions
  teachingNote?: string; // First-time concept explanation (legacy, replaced by lesson)
  lesson?: Lesson; // Full lesson shown before the exercise

  // Type-specific fields
  code?: string; // Template code (fill-blank, fix-bug)
  blanks?: BlankDefinition[]; // For fill-blank
  options?: { label: string; value: string }[]; // For multiple-choice
  correctOptions?: string[]; // For multiple-choice
  expectedOutput?: string; // For predict-output
  codeLines?: { id: string; text: string }[]; // For order-code
  correctOrder?: string[]; // For order-code
  starterCode?: string; // For write-code

  validation: ValidationRule[];
  hints: Hint[];
}

export interface Section {
  id: number;
  title: string;
  description: string;
  icon: string; // lucide icon name
  exerciseIds: number[];
  requiredToUnlock: number; // exercises needed to unlock next section
}

export interface ExerciseProgress {
  exerciseId: number;
  completed: boolean;
  attempts: number;
  hintsUsed: number;
  completedAt?: string;
}

export interface UserProgress {
  exercises: Record<number, ExerciseProgress>;
  unlockedSections: number[];
  lastExerciseId?: number;
}
