import { StyleSheet, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Home</Text>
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
});
