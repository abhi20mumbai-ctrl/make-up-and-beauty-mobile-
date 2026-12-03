import { Redirect } from 'expo-router';

import { useAuth } from '@/contexts/auth-context';
import OnboardingScreen from './(onboarding)/index';

export default function AppIndexScreen() {
  const { session, hasCompletedOnboarding } = useAuth();

  if (session) {
    return <Redirect href="/(app)/(tabs)" />;
  }

  if (hasCompletedOnboarding) {
    return <Redirect href="/login" />;
  }

  return <OnboardingScreen />;
}
