import type { YogaInitialContext } from "graphql-yoga";
import { prisma } from "./lib/prisma";
import { verifyToken } from "./lib/jwt";
import type { GraphQLContext } from "./types/context";

// Builds per-request context. Reads the Authorization header ("Bearer <token>"),
// verifies it, and attaches the decoded user (or null) so resolvers can check auth.
export async function createContext({ request }: YogaInitialContext): Promise<GraphQLContext> {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  const user = token ? verifyToken(token) : null;

  return { prisma, user };
}
