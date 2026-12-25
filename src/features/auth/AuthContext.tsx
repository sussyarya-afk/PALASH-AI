import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';
import type { User, AuthState } from '@/types';
import { getLanguage } from '@/data/languages';
import { sleep } from '@/lib/utils';
import { getDemoTeacher, DEMO_TEACHERS } from '@/data/students';
import { backendJson, IS_MOCK_MODE } from '@/services/api';

// --------------------------------------------------
// Auth Context
// --------------------------------------------------

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// --------------------------------------------------
// Mock credentials (frontend only — never real auth)
// --------------------------------------------------
const MOCK_CREDENTIALS: Record<string, User> = {
  'teacher@palash.ai': getDemoTeacher(),
  'rajan@palash.ai': DEMO_TEACHERS[1],
};
const MOCK_PASSWORD = 'password123';

const AUTH_STORAGE_KEY = 'palash_auth_user';

function loadPersistedUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw) as User;
    return { ...user, preferredLanguage: getLanguage(user.preferredLanguage).id };
  } catch {
    return null;
  }
}

// --------------------------------------------------
// AuthProvider
// --------------------------------------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => IS_MOCK_MODE ? loadPersistedUser() : null);
  const [isLoading, setIsLoading] = useState(!IS_MOCK_MODE);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (IS_MOCK_MODE) return;
    let active = true;
    void backendJson<User>('/api/auth/me').then(value => {
      if (active) setUser(value);
    }).catch((err: Error) => {
      if (active && err.message !== 'Sign in to continue.') setError(err.message);
    }).finally(() => {
      if (active) setIsLoading(false);
    });
    return () => { active = false; };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    if (!IS_MOCK_MODE) {
      try {
        setUser(await backendJson<User>('/api/auth/login', 'POST', { email, password }));
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Sign-in failed.');
        return false;
      } finally {
        setIsLoading(false);
      }
    }

    await sleep(1200); // simulate auth API call

    const normalizedEmail = email.trim().toLowerCase();
    const matchedUser = MOCK_CREDENTIALS[normalizedEmail];

    if (!matchedUser || password !== MOCK_PASSWORD) {
      setError('Invalid email or password. Try teacher@palash.ai / password123');
      setIsLoading(false);
      return false;
    }

    setUser(matchedUser);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(matchedUser));
    } catch {
      // Demo sign-in can still work in this tab.
    }
    setIsLoading(false);
    return true;
  }, []);

  const logout = useCallback(async () => {
    setError(null);
    if (!IS_MOCK_MODE) {
      try {
        await backendJson('/api/auth/logout', 'POST');
        setUser(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Sign-out failed.');
      }
      return;
    }
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Local storage can be blocked by browser settings.
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        error,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// --------------------------------------------------
// Hook
// --------------------------------------------------

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within <AuthProvider>');
  }
  return ctx;
}
