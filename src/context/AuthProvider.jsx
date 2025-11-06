import { useState, useEffect, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import { checkAuth, login, refreshToken } from "@/api/auth";
import { setupInterceptors } from "@/api/interceptors";

const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(0);

  const handleLogin = async (credentials) => {
    try {
      const data = await login(credentials);
      setUserId(data.userId);
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      throw msg;
    }
  };

    const handleLogout = useCallback(() => {
    setUserId(0);
  }, []);

  const handleRefresh = useCallback(async () => {
    try {
      await refreshToken();
    } catch {
      handleLogout();
    }
  }, [handleLogout]);

  const handleCheckAuth = useCallback(async () => {
    try {
      await checkAuth();
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (userId === 0) return;
    const interval = setInterval(handleRefresh, 55 * 60 * 1000);
    return () => clearInterval(interval);
  }, [userId, handleRefresh]);

  useEffect(() => {
    setupInterceptors(handleRefresh, handleLogout);
  }, [handleRefresh, handleLogout]);

  return (
    <AuthContext.Provider value={{ userId, handleLogin, handleLogout, handleCheckAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;