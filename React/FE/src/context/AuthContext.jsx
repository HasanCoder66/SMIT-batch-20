import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { authApi, userApi } from "../api/index.js";
import { tokenStore } from "../api/client.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!tokenStore.get());

  const logout = useCallback(() => { tokenStore.clear(); setUser(null); }, []);

  const refreshUser = useCallback(async () => {
    const res = await userApi.me();
    setUser(res.data);
    return res.data;
  }, []);

  useEffect(() => {
    if (!tokenStore.get()) return;
    refreshUser().catch(logout).finally(() => setLoading(false));
  }, [refreshUser, logout]);

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    tokenStore.set(res.token);
    return refreshUser();
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser, isAdmin: user?.role === "admin" }}>
      {children}
    </AuthContext.Provider>
  );
}
