import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';

export default function ScanScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Scan</Text>
      <Link href="/scanning/real-time-scanner" asChild>
        <Pressable accessibilityRole="link">
          <Text style={styles.link}>Real time Scanner</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.white,
  },
  title: {
    color: Palette.ink,
    fontSize: 24,
    fontWeight: '700',
  },
  link: {
    marginTop: 16,
    color: '#7C3AED',
    fontSize: 16,
    fontWeight: '600',
  },
});
