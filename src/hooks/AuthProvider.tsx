import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { authService } from '@/config/auth';
import type { AuthUser } from '@/core/ports/AuthPort';

type SignUpOutcome = {
  error: string | null;
  requiresEmailConfirmation: boolean;
};

type AuthContextValue = {
  user: AuthUser | null;
  /** `true` mientras se recupera la sesión guardada (evita el flash de login). */
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string) => Promise<SignUpOutcome>;
  signOut: () => Promise<string | null>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    authService
      .getSession()
      .then((sessionUser) => {
        if (!isActive) return;
        setUser(sessionUser);
      })
      .catch(() => {
        // Sin sesión recuperable: se queda como invitado.
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    const unsubscribe = authService.onAuthChange((nextUser) => {
      if (!isActive) return;
      setUser(nextUser);
    });

    return () => {
      isActive = false;
      unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { user: nextUser, error } = await authService.signIn(email, password);
    if (nextUser) setUser(nextUser);
    return error;
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    const result = await authService.signUp(email, password);
    if (result.user) setUser(result.user);
    return {
      error: result.error,
      requiresEmailConfirmation: result.requiresEmailConfirmation,
    };
  }, []);

  const signOut = useCallback(async () => {
    const { error } = await authService.signOut();
    if (!error) setUser(null);
    return error;
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, signIn, signUp, signOut }),
    [user, isLoading, signIn, signUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>.');
  }

  return context;
}
