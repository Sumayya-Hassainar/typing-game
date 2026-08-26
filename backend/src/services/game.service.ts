import type { PrismaClient } from "@prisma/client";
import type { SaveGameResultInput } from "../validation/game.schema";

export async function saveGameResult(
  prisma: PrismaClient,
  userId: string,
  input: SaveGameResultInput
) {
  const totalTimeMs = input.rawTimeMs + input.penaltyMs;

  return prisma.gameResult.create({
    data: {
      userId,
      totalTimeMs,
      rawTimeMs: input.rawTimeMs,
      penaltyMs: input.penaltyMs,
      correctCount: input.correctCount,
      wrongAttempts: input.wrongAttempts,
    },
  });
}

export async function getGameHistory(prisma: PrismaClient, userId: string) {
  return prisma.gameResult.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getBestScore(prisma: PrismaClient, userId: string) {
  return prisma.gameResult.findFirst({
    where: { userId },
    orderBy: { totalTimeMs: "asc" },
  });
}

// Leaderboard = each player's personal best, ranked ascending (lower time is better).
// Grouped in two steps because Prisma's groupBy doesn't easily join back to username
// in one query: first get each user's min totalTimeMs, then fetch usernames.
export async function getLeaderboard(prisma: PrismaClient, limit: number) {
  const bestPerUser = await prisma.gameResult.groupBy({
    by: ["userId"],
    _min: { totalTimeMs: true },
  });

  const sorted = bestPerUser
    .filter((row) => row._min.totalTimeMs !== null)
    .sort((a, b) => (a._min.totalTimeMs as number) - (b._min.totalTimeMs as number))
    .slice(0, limit);

  const userIds = sorted.map((row) => row.userId);
  const users = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true, username: true },
  });
  const usernameById = new Map(users.map((u) => [u.id, u.username]));

  return sorted.map((row, index) => ({
    rank: index + 1,
    username: usernameById.get(row.userId) ?? "unknown",
    bestTimeMs: row._min.totalTimeMs as number,
  }));
}
