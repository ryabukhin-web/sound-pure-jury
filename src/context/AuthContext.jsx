import { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { authApi } from '../api/auth';
import { setAuthToken } from '../api/client';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if(!token) {
      setIsLoading(false);
      return;
    }
    setAuthToken(token);
    authApi.me()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('token');
        setAuthToken(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (credentials) => {
    const { token, user } = await authApi.login(credentials);
    localStorage.setItem('token', token);
    setAuthToken(token);
    setUser(user);
  }, []);

  const logout = useCallback( async () => {
    await authApi.logout().catch(() => {});
    localStorage.removeItem('token');
    setAuthToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, isLoading, login, logout }),
    [user, isLoading, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
