'use client';

import { createContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthService } from '@/application/services/AuthService';
import { tokenStorage } from '@/infrastructure/storage/tokenStorage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      const token = tokenStorage.get();

      if (!token) {
        setInitializing(false);
        return;
      }

      try {
        const currentUser = await AuthService.me();
        setUser(currentUser);
      } catch {
        AuthService.logout();
      } finally {
        setInitializing(false);
      }
    }

    restoreSession();
  }, []);

  async function login(credentials) {
    setLoading(true);

    try {
      const authenticatedUser = await AuthService.login(credentials);
      setUser(authenticatedUser);
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    AuthService.logout();
    setUser(null);
    router.push('/login');
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      initializing,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, loading, initializing],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
