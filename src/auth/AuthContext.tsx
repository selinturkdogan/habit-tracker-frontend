import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import * as api from "../api/mock";
import { User } from "../api/types";

interface AuthCtx {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ requires_2fa: boolean; temp_token?: string }>;
  register: (email: string, password: string, timezone: string) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<Pick<User, "timezone">>) => Promise<void>;
  refreshMe: () => Promise<void>;
}

const AuthContext = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = api.getToken();
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.loginRaw(email, password);
    if (!res.requires_2fa && res.user) {
      setUser(res.user);
    }
    return { requires_2fa: res.requires_2fa, temp_token: res.temp_token };
  };

  const register = async (email: string, password: string, timezone: string) => {
    const res = await api.register(email, password, timezone);
    setUser(res.user);
  };

  const logout = () => {
    api.logout();
    setUser(null);
  };

  const updateUser = async (patch: Partial<Pick<User, "timezone">>) => {
    const u = await api.updateMe(patch);
    setUser(u);
  };

  const refreshMe = async () => {
    const u = await api.getMe();
    setUser(u);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, refreshMe }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
