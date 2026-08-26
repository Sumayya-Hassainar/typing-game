import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { gqlClient, setAuthToken, loadStoredToken } from "../graphql/client";
import { LOGIN_MUTATION, REGISTER_MUTATION } from "../graphql/mutations";
import { ME_QUERY } from "../graphql/queries";
import type { User } from "../types/game";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = loadStoredToken();
    if (!token) {
      setLoading(false);
      return;
    }
    gqlClient
      .request<{ me: User | null }>(ME_QUERY)
      .then((data) => setUser(data.me))
      .catch(() => setAuthToken(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(username: string, password: string) {
    const data = await gqlClient.request<{ login: { token: string; user: User } }>(
      LOGIN_MUTATION,
      { input: { username, password } }
    );
    setAuthToken(data.login.token);
    setUser(data.login.user);
  }

  async function register(username: string, password: string) {
    const data = await gqlClient.request<{ register: { token: string; user: User } }>(
      REGISTER_MUTATION,
      { input: { username, password } }
    );
    setAuthToken(data.register.token);
    setUser(data.register.user);
  }

  function logout() {
    setAuthToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used within AuthProvider");
  return ctx;
}
