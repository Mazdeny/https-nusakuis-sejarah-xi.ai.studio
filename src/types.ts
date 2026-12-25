export type ChapterId =
  | 'pergerakan'
  | 'jepang'
  | 'proklamasi'
  | 'mempertahankan';

export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit';

export type GameMode = 'challenge' | 'chapter' | 'marathon';

export type AppView =
  | 'home'
  | 'chapters'
  | 'quiz'
  | 'result'
  | 'leaderboard'
  | 'howto';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  title: string;
  shortTitle: string;
  period: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  cropFrame?: boolean;
}

export interface Question {
  id: string;
  chapterId: ChapterId;
  yearLabel: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface RankTier {
  id: string;
  level: number;
  title: string;
  subtitle: string;
  minXp: number;
  accentHex: string;
  softBgHex: string;
  description: string;
}

export interface PlayerProfile {
  name: string;
  className: string;
  totalXp: number;
  gamesPlayed: number;
  bestScore: number;
  chapterBest: Record<ChapterId, number>;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  className: string;
  mode: GameMode;
  chapterId?: ChapterId;
  score: number;
  correctCount: number;
  totalQuestions: number;
  accuracy: number;
  maxCombo: number;
  avgTimeSec: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'D';
  rankTitle: string;
  dateIso: string;
}

export interface AnsweredRecord {
  question: Question;
  selectedIndex: number | null;
  isCorrect: boolean;
  isTimeout: boolean;
  timeSpentSec: number;
  pointsEarned: number;
  comboAfter: number;
  usedHint: boolean;
  usedFiftyFifty: boolean;
}

export interface LifelineState {
  fiftyFiftyLeft: number;
  hintLeft: number;
  extraTimeLeft: number;
}

export interface QuizSessionConfig {
  mode: GameMode;
  chapterId?: ChapterId;
  questions: Question[];
  timePerQuestion: number;
}

export interface ScorePopup {
  id: number;
  label: string;
  sublabel?: string;
  tone: 'positive' | 'combo' | 'time' | 'negative';
}
