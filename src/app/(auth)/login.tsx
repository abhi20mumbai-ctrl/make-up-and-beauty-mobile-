
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Palette } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';

export default function LoginScreen() {
  const { signIn } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.brandWrap}>
          <View style={styles.brandBadge}>
            <Text style={styles.brandMark}>✦</Text>
          </View>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to continue your beauty routine.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput value="hello@beauty.com" style={styles.input} editable={false} />

          <Text style={styles.fieldLabel}>Password</Text>
          <TextInput value="••••••••••" style={styles.input} secureTextEntry editable={false} />

          <Pressable style={styles.primaryButton} onPress={signIn}>
            <Text style={styles.buttonText}>Continue</Text>
          </Pressable>

          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Create account</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.surface,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: Palette.surface,
  },
  brandWrap: {
    alignItems: 'center',
    marginBottom: 26,
  },
  brandBadge: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: Palette.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 8,
  },
  brandMark: {
    color: Palette.white,
    fontSize: 28,
    fontWeight: '700',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: Palette.ink,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: Palette.inkSecondary,
    textAlign: 'center',
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: 28,
    padding: 22,
    shadowColor: Palette.shadowInk,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Palette.inkSecondary,
    marginBottom: 8,
  },
  input: {
    borderRadius: 14,
    backgroundColor: Palette.surfaceRaised,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 15,
    color: Palette.ink,
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: Palette.primary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: Palette.white,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: Palette.surfaceRaised,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: {
    color: Palette.ink,
    fontSize: 15,
    fontWeight: '600',
  },
});
