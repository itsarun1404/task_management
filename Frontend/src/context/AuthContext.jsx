import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { loginApi, getMeApi } from "../api/authApi";
import { TOKEN_KEY, USER_KEY } from "../utils/constants";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
  });
  const [booting, setBooting] = useState(!!localStorage.getItem(TOKEN_KEY));

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  // On page refresh: verify the stored token with GET /auth/me (keeps login persistent)
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    getMeApi()
      .then((u) => { setUser(u); localStorage.setItem(USER_KEY, JSON.stringify(u)); })
      .catch(logout)
      .finally(() => setBooting(false));
  }, [logout]);

  const login = async (email, password) => {
    const d = await loginApi({ email, password });
    const token = d?.token || d?.accessToken;
    const u = d?.user;
    if (!token) throw new Error("Token missing in login response");
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(u));
    setUser(u);
    return u;
  };

  return (
    <AuthContext.Provider value={{ user, booting, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
