import type { PrismaClient } from "@prisma/client";
import { hashPassword, comparePassword } from "../lib/password";
import { signToken } from "../lib/jwt";
import { ConflictError, AuthenticationError } from "../lib/errors";
import type { RegisterInput, LoginInput } from "../validation/auth.schema";

export async function registerUser(prisma: PrismaClient, input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { username: input.username } });
  if (existing) {
    throw new ConflictError("Username is already taken");
  }

  const passwordHash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: { username: input.username, passwordHash },
  });

  const token = signToken({ userId: user.id, username: user.username });
  return { token, user };
}

export async function loginUser(prisma: PrismaClient, input: LoginInput) {
  const user = await prisma.user.findUnique({ where: { username: input.username } });
  if (!user) {
    throw new AuthenticationError("Invalid username or password");
  }

  const valid = await comparePassword(input.password, user.passwordHash);
  if (!valid) {
    throw new AuthenticationError("Invalid username or password");
  }

  const token = signToken({ userId: user.id, username: user.username });
  return { token, user };
}
