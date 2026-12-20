export type ChapterKey = 'easy' | 'medium' | 'hard';

export type AppView = 'cheat-sheet' | 'map' | 'comic' | 'write' | 'verbs';

export interface ComicPanel {
  step: number;
  caption: string;
  dialogue: string;
  highlight: string;
  sceneTag: string;
  mood: 'curious' | 'action' | 'aha';
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarRule {
  n: number;
  shortNav: string;
  chapter: ChapterKey;
  chapterLabel: string;
  chapterName: string;
  badgeClasses: string;
  title: string;
  formula: string;
  formulaParts: { label: string; example: string }[];
  rule: string;
  example: string;
  tip: string;
  wrongExample: string;
  rightExample: string;
  hasIrregularVerbs: boolean;
  comicPanels: ComicPanel[];
  quiz: QuizQuestion[];
  writingPrompt: string;
  starterIdeas: string[];
}

export interface IrregularVerb {
  v1: string;
  v2: string;
  v3: string;
  meaning: string;
  example: string;
}

export interface WritingCheckResult {
  isCorrect: boolean;
  score: number;
  headline: string;
  feedback: string;
  correctedSentence: string;
  tip: string;
}

export interface SavedWritingAttempt {
  id: string;
  levelNumber: number;
  sentence: string;
  score: number;
  isCorrect: boolean;
  headline: string;
  correctedSentence: string;
  timestamp: string;
}

export interface UserProgress {
  points: number;
  masteredLevels: number[];
  answeredQuizIds: string[];
  masteredVerbs: string[];
  writingAttempts: SavedWritingAttempt[];
  speechRate: number;
}
