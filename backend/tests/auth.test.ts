import { describe, it, expect, beforeEach, afterAll } from "bun:test";
import { registerUser, loginUser } from "../src/services/auth.service";
import { prisma, resetDb } from "./setup";

describe("auth service", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await resetDb();
    await prisma.$disconnect();
  });

  it("registers a new user and returns a token", async () => {
    const { token, user } = await registerUser(prisma, {
      username: "sumi_dev",
      password: "secret123",
    });
    expect(token).toBeTruthy();
    expect(user.username).toBe("sumi_dev");
  });

  it("rejects registration with a duplicate username", async () => {
    await registerUser(prisma, { username: "sumi_dev", password: "secret123" });
    await expect(
      registerUser(prisma, { username: "sumi_dev", password: "anotherpass" })
    ).rejects.toThrow(/already taken/i);
  });

  it("logs in with correct credentials", async () => {
    await registerUser(prisma, { username: "sumi_dev", password: "secret123" });
    const { token } = await loginUser(prisma, {
      username: "sumi_dev",
      password: "secret123",
    });
    expect(token).toBeTruthy();
  });

  it("rejects login with wrong password", async () => {
    await registerUser(prisma, { username: "sumi_dev", password: "secret123" });
    await expect(
      loginUser(prisma, { username: "sumi_dev", password: "wrongpass" })
    ).rejects.toThrow(/invalid username or password/i);
  });
});
