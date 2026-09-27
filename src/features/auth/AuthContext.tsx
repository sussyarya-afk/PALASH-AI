import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { User, AuthState } from '@/types';
import { sleep } from '@/lib/utils';
import { getDemoTeacher, DEMO_TEACHERS } from '@/data/students';

// --------------------------------------------------
// Auth Context
// --------------------------------------------------

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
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
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

// --------------------------------------------------
// AuthProvider
// --------------------------------------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadPersistedUser);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    await sleep(1200); // simulate auth API call

    const normalizedEmail = email.trim().toLowerCase();
    const matchedUser = MOCK_CREDENTIALS[normalizedEmail];

    if (!matchedUser || password !== MOCK_PASSWORD) {
      setError('Invalid email or password. Try teacher@palash.ai / password123');
      setIsLoading(false);
      return;
    }

    setUser(matchedUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(matchedUser));
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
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
