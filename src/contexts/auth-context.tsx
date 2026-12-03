
import {
  createContext,
  useMemo,
  useCallback,
  useContext,
  useState,
  type PropsWithChildren,
} from 'react';

type AuthContextType = {
  session: string | null;
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;
  signIn: () => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<string | null>(null);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const completeOnboarding = useCallback(() => {
    setHasCompletedOnboarding(true);
  }, []);

  const signIn = useCallback(() => {
    setSession('demo-session');
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      hasCompletedOnboarding,
      completeOnboarding,
      signIn,
      signOut,
    }),
    [session, hasCompletedOnboarding, completeOnboarding, signIn, signOut],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
