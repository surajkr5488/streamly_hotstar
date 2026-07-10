import { authService } from "@/services/authService";
import { AuthApiError } from "@/types/auth";

describe("authService.login", () => {
  it("resolves a session with a token for the seeded demo account", async () => {
    const session = await authService.login({ email: "demo@streamly.app", password: "password123" });
    expect(session.token).toEqual(expect.stringContaining("access_"));
    expect(session.refreshToken).toEqual(expect.stringContaining("refresh_"));
    expect(session.user.email).toBe("demo@streamly.app");
    expect(session.expiresAt).toBeGreaterThan(Date.now());
  });

  it("rejects with AuthApiError for a wrong password", async () => {
    await expect(
      authService.login({ email: "demo@streamly.app", password: "wrong-password" })
    ).rejects.toThrow(AuthApiError);
  });

  it("rejects with AuthApiError for an unknown email", async () => {
    await expect(
      authService.login({ email: "nobody@streamly.app", password: "password123" })
    ).rejects.toThrow(AuthApiError);
  });
});

describe("authService.register", () => {
  it("creates a new account and returns a valid session", async () => {
    const email = `new-user-${Date.now()}@streamly.app`;
    const session = await authService.register({ name: "Test User", email, password: "supersecret" });
    expect(session.user.email).toBe(email.toLowerCase());
    expect(session.user.name).toBe("Test User");
  });

  it("rejects registering with an email that is already in use", async () => {
    await expect(
      authService.register({ name: "Duplicate", email: "demo@streamly.app", password: "password123" })
    ).rejects.toThrow(AuthApiError);
  });

  it("allows logging in immediately after registering", async () => {
    const email = `roundtrip-${Date.now()}@streamly.app`;
    await authService.register({ name: "Round Trip", email, password: "roundtrip1" });
    const session = await authService.login({ email, password: "roundtrip1" });
    expect(session.user.email).toBe(email.toLowerCase());
  });
});

describe("authService.logout", () => {
  it("resolves without throwing", async () => {
    await expect(authService.logout("some-token")).resolves.toBeUndefined();
  });
});
