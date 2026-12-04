import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { AppTheme, Palette, Spacing } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding, signIn } = useAuth();
  const [step, setStep] = useState(0);

  const steps = [
    {
      image: require('@assets/images/onboarding/step-1.png'),
      title: 'AI That Knows Your Style',
      subtitle: 'Get instant, personalized makeup and outfit suggestions designed just for you.',
    },
    {
      image: require('@assets/images/onboarding/step-2.png'),
      title: 'Meet Your AI Styling Expert',
      subtitle:
        'Powered by advanced AI, get personalized makeup and fashion recommendations tailored to your unique features, style, and occasion — instantly.',
    },
    {
      image: require('@assets/images/onboarding/step-3.png'),
      title: 'From Look To Service – All in One Place',
      subtitle:
        'Discover the right beauty experts and book personalized services that bring every look to life.',
    },
    {
      image: require('@assets/images/onboarding/step-4.png'),
      title: 'Let’s Join with Us',
      subtitle:
        'Discover personalized beauty and fashion recommendations, tailored to your unique style and occasion.',
    },
  ];
  const currentStep = steps[step];

  const handleContinue = () => {
    if (step < steps.length - 1) {
      setStep((current) => current + 1);
      return;
    }

    completeOnboarding();
    router.replace('/login');
  };

  const handleJoin = () => {
    completeOnboarding();
    signIn();
    router.replace('/(app)/(tabs)');
  };

  const handleJoinWithEmail = () => {
    completeOnboarding();
    router.replace('/login');
  };

  const handleSignIn = () => {
    completeOnboarding();
    router.replace('/login');
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar hidden />
      <View style={styles.frame}>
        <Image
          source={currentStep.image}
          style={styles.designImage}
          contentFit="cover"
        />
        <LinearGradient
          colors={[
            Palette.imageOverlayLight,
            Palette.imageOverlayMid,
            Palette.imageOverlayStrong,
          ]}
          locations={[0, 0.48, 1]}
          style={styles.imageOverlay}
        />
        <LinearGradient
          colors={[
            Palette.bottomOverlayStart,
            Palette.bottomOverlayMid,
            Palette.bottomOverlayEnd,
          ]}
          locations={[0, 0.42, 1]}
          style={styles.bottomOverlay}
        >
          <Text style={styles.title}>{currentStep.title}</Text>
          <Text style={styles.subtitle}>{currentStep.subtitle}</Text>

          <View style={styles.progressRow}>
            {steps.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  index === step && styles.activeDot,
                ]}
              />
            ))}
          </View>

          {step === steps.length - 1 ? (
            <View style={styles.joinActions}>
              <Button
                label="Join with Google"
                size="large"
                variant="secondary"
                onPress={handleJoin}
                icon={
                  <Image
                    source={require('@assets/images/onboarding/google_icon.png')}
                    style={styles.googleIcon}
                    contentFit="contain"
                  />
                }
                iconPosition="left"
              />
              <Button
                label="Join with Email"
                size="large"
                variant="active"
                onPress={handleJoinWithEmail}
                icon={<SymbolView name="envelope.fill" size={18} tintColor={Palette.white} />}
                iconPosition="left"
              />
              <Text style={styles.loginText}>
                Already have an account?{' '}
                <Text
                  style={styles.loginAccent}
                  onPress={handleSignIn}
                >
                  Sign In
                </Text>
              </Text>
            </View>
          ) : (
            <>
              <Button
                label={step === steps.length - 2 ? 'Get started' : 'Next'}
                size="large"
                variant={step === steps.length - 2 ? 'active' : 'primary'}
                onPress={handleContinue}
                icon={
                  <SymbolView
                    name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
                    size={24}
                    weight="bold"
                    tintColor={Palette.white}
                    style={styles.arrowIcon}
                  />
                }
                style={styles.ctaButton}
              />

              <Text style={styles.loginText}>
                Already have an account?{' '}
                <Text
                  accessibilityRole="link"
                  onPress={handleSignIn}
                  style={styles.loginAccent}
                >
                  Sign In
                </Text>
              </Text>
            </>
          )}
        </LinearGradient>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    width: '100%',
    height: '100%',
    backgroundColor: Palette.white,
    overflow: 'hidden',
    position: 'relative',
  },
  designImage: {
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 2,
  },
  bottomOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 3,
    minHeight: 300,
    paddingHorizontal: Spacing.four,
    paddingTop: 48,
    paddingBottom: 28,
    alignItems: 'center',
  },
  title: {
    color: Palette.white,
    ...AppTheme.typography.display,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    color: Palette.white,
    ...AppTheme.typography.body,
    textAlign: 'center',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: 12,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Palette.border,
  },
  activeDot: {
    width: 42,
    backgroundColor: Palette.Orange,
  },
  ctaButton: {
    marginTop: 16,
  },
  joinActions: {
    width: '100%',
    gap: 12,
    marginTop: 16,
    alignItems: 'center',
  },
  arrowIcon: {
    width: 24,
    height: 24,
  },
  googleIcon: {
    width: 18,
    height: 18,
  },
  loginText: {
    marginTop: 14,
    color: Palette.white,
    fontSize: 16,
    fontWeight: '500',
  },
  loginAccent: {
    color: Palette.Orange,
    fontWeight: '700',
  },
});
