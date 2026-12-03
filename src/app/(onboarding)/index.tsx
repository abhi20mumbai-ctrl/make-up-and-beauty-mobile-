import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';

import { AppTheme, Palette, Spacing } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding } = useAuth();

  const handleContinue = () => {
    completeOnboarding();
    router.replace('/login');
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar hidden />
      <View style={styles.frame}>
        <Image
          source={require('@assets/images/onboarding/step-1.png')}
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
          <Text style={styles.title}>AI That Knows Your Style</Text>
          <Text style={styles.subtitle}>
            Get instant, personalized makeup and{'\n'}
            outfit suggestions designed just for you.
          </Text>

          <View style={styles.progressRow}>
            <View style={[styles.progressDot, styles.activeDot]} />
            <View style={styles.progressDot} />
            <View style={styles.progressDot} />
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Next"
            style={styles.ctaButton}
            onPress={handleContinue}
          >
            <Text style={styles.ctaText}>Next</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>

          <Text style={styles.loginText}>
            Already have an account? <Text style={styles.loginAccent}>Sign In</Text>
          </Text>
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
    minHeight: 330,
    paddingHorizontal: Spacing.four,
    paddingTop: 68,
    paddingBottom: 36,
    alignItems: 'center',
  },
  title: {
    color: Palette.white,
    ...AppTheme.typography.display,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    color: Palette.white,
    ...AppTheme.typography.body,
    textAlign: 'center',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginTop: 18,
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
    width: '100%',
    height: 58,
    marginTop: Spacing.four,
    borderRadius: AppTheme.radius.lg,
    backgroundColor: Palette.primaryButton,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    color: Palette.white,
    ...AppTheme.typography.button,
  },
  arrow: {
    color: Palette.white,
    fontSize: 20,
    marginLeft: 12,
  },
  loginText: {
    marginTop: Spacing.four,
    color: Palette.white,
    fontSize: 16,
    fontWeight: '500',
  },
  loginAccent: {
    color: Palette.Orange,
    fontWeight: '700',
  },
});
