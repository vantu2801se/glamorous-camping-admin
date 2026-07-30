import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AdminUser } from "../types";

const AUTH_STORAGE_KEY = "gc_admin_auth";

const VALID_CREDENTIALS = {
  email: "thang@glamorous-camping.vn",
  password: "Abc123456",
};

const ADMIN_USER: AdminUser = {
  email: VALID_CREDENTIALS.email,
  name: "Thắng",
  role: "Quản trị viên",
};

type AuthContextValue = {
  user: AdminUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored === VALID_CREDENTIALS.email) {
      setUser(ADMIN_USER);
    }
    setReady(true);
  }, []);

  const login = (email: string, password: string): boolean => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === VALID_CREDENTIALS.email &&
      password === VALID_CREDENTIALS.password
    ) {
      setUser(ADMIN_USER);
      localStorage.setItem(AUTH_STORAGE_KEY, VALID_CREDENTIALS.email);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);

  if (!ready) return null;

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
