import { describe, it, expect, beforeEach, afterAll } from "bun:test";
import { registerUser } from "../src/services/auth.service";
import {
  saveGameResult,
  getGameHistory,
  getBestScore,
} from "../src/services/game.service";
import { saveGameResultSchema } from "../src/validation/game.schema";
import { prisma, resetDb } from "./setup";

describe("game service", () => {
  let userId: string;

  beforeEach(async () => {
    await resetDb();
    const { user } = await registerUser(prisma, {
      username: "player1",
      password: "secret123",
    });
    userId = user.id;
  });

  afterAll(async () => {
    await resetDb();
    await prisma.$disconnect();
  });

  it("computes totalTimeMs as rawTimeMs + penaltyMs", async () => {
    const result = await saveGameResult(prisma, userId, {
      rawTimeMs: 8000,
      penaltyMs: 1000, // 2 wrong attempts * 500ms
      correctCount: 20,
      wrongAttempts: 2,
    });
    expect(result.totalTimeMs).toBe(9000);
  });

  it("validation rejects a game with correctCount !== 20", () => {
    const parsed = saveGameResultSchema.safeParse({
      rawTimeMs: 8000,
      penaltyMs: 0,
      correctCount: 15,
      wrongAttempts: 0,
    });
    expect(parsed.success).toBe(false);
  });

  it("validation rejects penaltyMs that doesn't match wrongAttempts * 500ms", () => {
    const parsed = saveGameResultSchema.safeParse({
      rawTimeMs: 8000,
      penaltyMs: 300, // should be wrongAttempts * 500
      correctCount: 20,
      wrongAttempts: 2,
    });
    expect(parsed.success).toBe(false);
  });

  it("returns best score as the lowest totalTimeMs", async () => {
    await saveGameResult(prisma, userId, {
      rawTimeMs: 9000, penaltyMs: 0, correctCount: 20, wrongAttempts: 0,
    });
    await saveGameResult(prisma, userId, {
      rawTimeMs: 7500, penaltyMs: 500, correctCount: 20, wrongAttempts: 1,
    });

    const best = await getBestScore(prisma, userId);
    expect(best?.totalTimeMs).toBe(8000);
  });

  it("returns game history ordered by most recent first", async () => {
    await saveGameResult(prisma, userId, {
      rawTimeMs: 9000, penaltyMs: 0, correctCount: 20, wrongAttempts: 0,
    });
    await saveGameResult(prisma, userId, {
      rawTimeMs: 8000, penaltyMs: 0, correctCount: 20, wrongAttempts: 0,
    });

    const history = await getGameHistory(prisma, userId);
    expect(history.length).toBe(2);
    expect(history[0].createdAt >= history[1].createdAt).toBe(true);
  });
});
