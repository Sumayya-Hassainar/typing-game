import { describe, it, expect, beforeEach, afterAll } from "bun:test";
import { registerUser } from "../src/services/auth.service";
import { saveGameResult, getLeaderboard } from "../src/services/game.service";
import { prisma, resetDb } from "./setup";

describe("leaderboard", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await resetDb();
    await prisma.$disconnect();
  });

  it("ranks players by their personal best time, ascending", async () => {
    const alex = (await registerUser(prisma, { username: "alex", password: "secret123" })).user;
    const john = (await registerUser(prisma, { username: "john", password: "secret123" })).user;
    const sarah = (await registerUser(prisma, { username: "sarah", password: "secret123" })).user;

    await saveGameResult(prisma, alex.id, { rawTimeMs: 8420, penaltyMs: 0, correctCount: 20, wrongAttempts: 0 });
    await saveGameResult(prisma, john.id, { rawTimeMs: 9150, penaltyMs: 0, correctCount: 20, wrongAttempts: 0 });
    await saveGameResult(prisma, sarah.id, { rawTimeMs: 9870, penaltyMs: 0, correctCount: 20, wrongAttempts: 0 });

    const board = await getLeaderboard(prisma, 10);

    expect(board.map((row) => row.username)).toEqual(["alex", "john", "sarah"]);
    expect(board[0].rank).toBe(1);
    expect(board[0].bestTimeMs).toBe(8420);
  });

  it("uses each player's best game, not their most recent", async () => {
    const alex = (await registerUser(prisma, { username: "alex", password: "secret123" })).user;

    await saveGameResult(prisma, alex.id, { rawTimeMs: 9000, penaltyMs: 0, correctCount: 20, wrongAttempts: 0 });
    await saveGameResult(prisma, alex.id, { rawTimeMs: 8000, penaltyMs: 0, correctCount: 20, wrongAttempts: 0 });
    await saveGameResult(prisma, alex.id, { rawTimeMs: 8500, penaltyMs: 0, correctCount: 20, wrongAttempts: 0 });

    const board = await getLeaderboard(prisma, 10);
    expect(board[0].bestTimeMs).toBe(8000);
  });

  it("respects the limit argument", async () => {
    for (let i = 0; i < 5; i++) {
      const u = (await registerUser(prisma, { username: `player${i}`, password: "secret123" })).user;
      await saveGameResult(prisma, u.id, { rawTimeMs: 8000 + i * 100, penaltyMs: 0, correctCount: 20, wrongAttempts: 0 });
    }
    const board = await getLeaderboard(prisma, 3);
    expect(board.length).toBe(3);
  });
});
