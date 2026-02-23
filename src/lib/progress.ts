import { UserProgress, ExerciseProgress } from './types';
import { sections } from '@/data/exercises';

const STORAGE_KEY = '4it101-progress';

const defaultProgress: UserProgress = {
  exercises: {},
  unlockedSections: [1], // Section 1 always unlocked
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultProgress;
    return JSON.parse(stored) as UserProgress;
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markExerciseComplete(
  exerciseId: number,
  hintsUsed: number
): UserProgress {
  const progress = loadProgress();

  const existing = progress.exercises[exerciseId];
  progress.exercises[exerciseId] = {
    exerciseId,
    completed: true,
    attempts: (existing?.attempts || 0) + 1,
    hintsUsed: Math.max(existing?.hintsUsed || 0, hintsUsed),
    completedAt: new Date().toISOString(),
  };

  progress.lastExerciseId = exerciseId;

  // Check if any new sections should be unlocked
  for (const section of sections) {
    if (progress.unlockedSections.includes(section.id)) continue;

    // Find the previous section
    const prevSection = sections.find((s) => s.id === section.id - 1);
    if (!prevSection) continue;

    // Count completed exercises in previous section
    const completedInPrev = prevSection.exerciseIds.filter(
      (id) => progress.exercises[id]?.completed
    ).length;

    if (completedInPrev >= prevSection.requiredToUnlock) {
      progress.unlockedSections.push(section.id);
    }
  }

  saveProgress(progress);
  return progress;
}

export function recordAttempt(exerciseId: number): UserProgress {
  const progress = loadProgress();
  const existing = progress.exercises[exerciseId];
  progress.exercises[exerciseId] = {
    exerciseId,
    completed: existing?.completed || false,
    attempts: (existing?.attempts || 0) + 1,
    hintsUsed: existing?.hintsUsed || 0,
    completedAt: existing?.completedAt,
  };
  saveProgress(progress);
  return progress;
}

export function getSectionProgress(sectionId: number): {
  completed: number;
  total: number;
  percentage: number;
} {
  const progress = loadProgress();
  const section = sections.find((s) => s.id === sectionId);
  if (!section) return { completed: 0, total: 0, percentage: 0 };

  const total = section.exerciseIds.length;
  const completed = section.exerciseIds.filter(
    (id) => progress.exercises[id]?.completed
  ).length;

  return {
    completed,
    total,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}

export function getGlobalProgress(): {
  completed: number;
  total: number;
  percentage: number;
} {
  const progress = loadProgress();
  const total = sections.reduce((sum, s) => sum + s.exerciseIds.length, 0);
  const completed = Object.values(progress.exercises).filter(
    (e) => e.completed
  ).length;

  return {
    completed,
    total,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}

export function isSectionUnlocked(sectionId: number): boolean {
  const progress = loadProgress();
  return progress.unlockedSections.includes(sectionId);
}

export function isSectionComplete(sectionId: number): boolean {
  const { completed, total } = getSectionProgress(sectionId);
  return completed === total && total > 0;
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
