import type { PrismaClient } from "@prisma/client";
import type { TokenPayload } from "../lib/jwt";

export interface GraphQLContext {
  prisma: PrismaClient;
  user: TokenPayload | null;
}
