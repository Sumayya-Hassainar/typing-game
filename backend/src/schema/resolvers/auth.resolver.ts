import { registerUser, loginUser } from "../../services/auth.service";
import { registerSchema, loginSchema } from "../../validation/auth.schema";
import { AuthenticationError, ValidationError } from "../../lib/errors";
import type { GraphQLContext } from "../../types/context";

export const authResolvers = {
  Query: {
    me: async (_parent: unknown, _args: unknown, ctx: GraphQLContext) => {
      if (!ctx.user) return null;
      return ctx.prisma.user.findUnique({ where: { id: ctx.user.userId } });
    },
  },
  Mutation: {
    register: async (_parent: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      const parsed = registerSchema.safeParse(args.input);
      if (!parsed.success) {
        throw new ValidationError(parsed.error.issues[0].message);
      }
      return registerUser(ctx.prisma, parsed.data);
    },
    login: async (_parent: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      const parsed = loginSchema.safeParse(args.input);
      if (!parsed.success) {
        throw new ValidationError(parsed.error.issues[0].message);
      }
      return loginUser(ctx.prisma, parsed.data);
    },
  },
};

export function requireAuth(ctx: GraphQLContext) {
  if (!ctx.user) {
    throw new AuthenticationError();
  }
  return ctx.user;
}
