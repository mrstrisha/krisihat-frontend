'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, setAuthToken } from '@/lib/api';
import { AppUser, exchangeAuthToken, signOut as authSignOut, useSession } from '@/lib/auth-client';

const clearToken = () => setAuthToken('');

type AuthContextValue = {
  user: AppUser | null;
  token: string;
  loading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  token: '',
  loading: true,
  refreshUser: async () => {},
  logout: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const [user, setUser] = useState<AppUser | null>(null);
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async (jwt: string) => {
    try {
      const res = await api.get<{ data: AppUser }>('/api/me');
      setUser(res.data);
      setToken(jwt);
    } catch {
      clearToken();
      setToken('');
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function sync() {
      if (isPending) return;
      if (!session?.user) {
        clearToken();
        if (active) {
          setUser(null);
          setToken('');
          setLoading(false);
        }
        return;
      }
      try {
        const jwt = await exchangeAuthToken();
        if (active) await loadProfile(jwt);
      } catch {
        if (active) {
          setUser(null);
          setToken('');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    sync();
    return () => {
      active = false;
    };
  }, [session?.user?.id, isPending, loadProfile]);

  const refreshUser = useCallback(async () => {
    const jwt = await exchangeAuthToken();
    await loadProfile(jwt);
  }, [loadProfile]);

  const logout = useCallback(async () => {
    try {
      await authSignOut();
    } finally {
      clearToken();
      setToken('');
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, refreshUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
