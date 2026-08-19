export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
};

type StoredSession = {
  user: AuthUser;
  refreshToken: string;
  accessToken?: string;
};

const STORAGE_KEY = "minimal-shop-session";

const readSession = (): StoredSession | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
};

let session: StoredSession | null =
  typeof window === "undefined" ? null : readSession();

const persist = () => {
  if (typeof window === "undefined") return;

  if (session) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
};

export const authStore = {
  getUser(): AuthUser | null {
    return session?.user ?? null;
  },

  getAccessToken(): string | null {
    return session?.accessToken ?? null;
  },

  getRefreshToken(): string | null {
    return session?.refreshToken ?? null;
  },

  setSession(
    user: AuthUser,
    accessToken: string,
    refreshToken: string
  ): void {
    session = { user, accessToken, refreshToken };
    persist();
  },

  setTokens(accessToken: string, refreshToken: string): void {
    if (!session) return;
    session = { ...session, accessToken, refreshToken };
    persist();
  },

  clear(): void {
    session = null;
    persist();
  },
};
