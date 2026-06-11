'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/presentation/hooks/useAuth';

export function RequireAuth({ children }) {
  const router = useRouter();
  const { initializing, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!initializing && !isAuthenticated) {
      router.replace('/login');
    }
  }, [initializing, isAuthenticated, router]);

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-600">
        Carregando...
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return children;
}
