export interface GameResult {
  id: string;
  totalTimeMs: number;
  rawTimeMs: number;
  penaltyMs: number;
  correctCount: number;
  wrongAttempts: number;
  createdAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  bestTimeMs: number;
}

export interface User {
  id: string;
  username: string;
  createdAt: string;
}

export type GameStatus = "idle" | "playing" | "finished";
