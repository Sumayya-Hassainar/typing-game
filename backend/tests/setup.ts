import { PrismaClient } from "@prisma/client";

// Uses the same DATABASE_URL as the app — point this at a disposable test DB
// (e.g. a separate docker-compose test service or a local Postgres schema)
// before running `bun test`. Never point this at production data.
export const prisma = new PrismaClient();

export async function resetDb() {
  await prisma.gameResult.deleteMany();
  await prisma.user.deleteMany();
}
