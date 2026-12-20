import type { UserProgress } from '../types/grammar';

const STORAGE_KEY = 'ug-grammar-quest-progress-v1';

export const DEFAULT_PROGRESS: UserProgress = {
  points: 130,
  masteredLevels: [],
  answeredQuizIds: [],
  masteredVerbs: [],
  writingAttempts: [],
  speechRate: 1.0,
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      points: typeof parsed.points === 'number' ? parsed.points : DEFAULT_PROGRESS.points,
      masteredLevels: Array.isArray(parsed.masteredLevels) ? parsed.masteredLevels : [],
      answeredQuizIds: Array.isArray(parsed.answeredQuizIds) ? parsed.answeredQuizIds : [],
      masteredVerbs: Array.isArray(parsed.masteredVerbs) ? parsed.masteredVerbs : [],
      writingAttempts: Array.isArray(parsed.writingAttempts) ? parsed.writingAttempts.slice(0, 20) : [],
      speechRate: parsed.speechRate === 0.72 ? 0.72 : 1.0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}
