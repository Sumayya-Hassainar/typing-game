import { saveGameResultSchema } from "../../validation/game.schema";
import { ValidationError } from "../../lib/errors";
import { requireAuth } from "./auth.resolver";
import {
  saveGameResult as saveGameResultService,
  getGameHistory,
  getBestScore,
  getLeaderboard,
} from "../../services/game.service";
import type { GraphQLContext } from "../../types/context";

export const gameResolvers = {
  Query: {
    myGameHistory: async (_parent: unknown, _args: unknown, ctx: GraphQLContext) => {
      const user = requireAuth(ctx);
      return getGameHistory(ctx.prisma, user.userId);
    },
    myBestScore: async (_parent: unknown, _args: unknown, ctx: GraphQLContext) => {
      const user = requireAuth(ctx);
      return getBestScore(ctx.prisma, user.userId);
    },
    leaderboard: async (
      _parent: unknown,
      args: { limit?: number },
      ctx: GraphQLContext
    ) => {
      const limit = Math.min(Math.max(args.limit ?? 10, 1), 100);
      return getLeaderboard(ctx.prisma, limit);
    },
  },
  Mutation: {
    saveGameResult: async (
      _parent: unknown,
      args: { input: unknown },
      ctx: GraphQLContext
    ) => {
      const user = requireAuth(ctx);
      const parsed = saveGameResultSchema.safeParse(args.input);
      if (!parsed.success) {
        throw new ValidationError(parsed.error.issues[0].message);
      }
      return saveGameResultService(ctx.prisma, user.userId, parsed.data);
    },
  },
};
