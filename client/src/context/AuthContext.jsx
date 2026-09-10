import { createContext, useCallback, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const TOKEN_KEY = "quicklink_token";
const USER_KEY = "quicklink_user";

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Centralizes auth state so every component (Navbar, Dashboard, etc.) sees
// the same logged-in user and reacts immediately to login/logout, instead of
// each page independently reading localStorage and going stale.
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() =>
    localStorage.getItem(TOKEN_KEY) ? readStoredUser() : null
  );

  // Keep other tabs/windows in sync (e.g. logging out in one tab shouldn't
  // leave another tab still showing a "logged in" dashboard).
  useEffect(() => {
    function handleStorage(e) {
      if (e.key === TOKEN_KEY || e.key === USER_KEY) {
        const t = localStorage.getItem(TOKEN_KEY);
        setToken(t);
        setUser(t ? readStoredUser() : null);
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = useCallback((newToken, newUser) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser || null));
    setToken(newToken);
    setUser(newUser || null);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = {
    token,
    user,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
