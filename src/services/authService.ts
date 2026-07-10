import { AuthApiError, AuthSession, AuthUser, LoginPayload, RegisterPayload } from "@/types/auth";


const NETWORK_DELAY_MS = 900;
const TOKEN_TTL_MS = 1000 * 60 * 60;

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  avatarUrl: string;
}


const accounts: StoredAccount[] = [
  {
    id: "u1",
    name: "Aditi Sharma",
    email: "demo@streamly.app",
    password: "password123",
    avatarUrl: "https://picsum.photos/seed/aditi-avatar/300/300",
  },
];

function delay<T>(value: T, ms: number = NETWORK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function makeToken(prefix: string, userId: string): string {
  const random = Math.random().toString(36).slice(2);
  return `${prefix}_${userId}_${Date.now()}_${random}`;
}

function toAuthUser(account: StoredAccount): AuthUser {
  return { id: account.id, name: account.name, email: account.email, avatarUrl: account.avatarUrl };
}

function buildSession(account: StoredAccount): AuthSession {
  return {
    token: makeToken("access", account.id),
    refreshToken: makeToken("refresh", account.id),
    user: toAuthUser(account),
    expiresAt: Date.now() + TOKEN_TTL_MS,
  };
}

export const authService = {
  async login({ email, password }: LoginPayload): Promise<AuthSession> {
    const normalizedEmail = email.trim().toLowerCase();
    const account = accounts.find((a) => a.email.toLowerCase() === normalizedEmail);

    if (!account || account.password !== password) {
      await delay(null, 500);
      throw new AuthApiError("Invalid email or password.");
    }

    return delay(buildSession(account));
  },

  async register({ name, email, password }: RegisterPayload): Promise<AuthSession> {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = accounts.some((a) => a.email.toLowerCase() === normalizedEmail);

    if (exists) {
      await delay(null, 500);
      throw new AuthApiError("An account with this email already exists.");
    }

    const account: StoredAccount = {
      id: `u${accounts.length + 1}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      avatarUrl: `https://picsum.photos/seed/${encodeURIComponent(normalizedEmail)}/300/300`,
    };
    accounts.push(account);

    return delay(buildSession(account));
  },

  /** Simulates invalidating the refresh token server-side. */
  async logout(_token: string): Promise<void> {
    await delay(undefined, 300);
  },

  /** Simulates a silent token refresh using a stored refresh token. */
  async refreshSession(session: AuthSession): Promise<AuthSession> {
    const account = accounts.find((a) => a.id === session.user.id);
    if (!account) {
      throw new AuthApiError("Session could not be refreshed. Please log in again.");
    }
    return delay(buildSession(account), 400);
  },
};
