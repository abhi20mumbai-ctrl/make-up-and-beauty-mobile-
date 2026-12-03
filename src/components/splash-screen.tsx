
import { useEffect } from 'react';
import {
  Image,
  StyleSheet,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type SplashScreenProps = {
  onFinish: () => void;
};

export function AppSplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timeout = setTimeout(onFinish, 3000);

    return () => clearTimeout(timeout);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[
          '#86198F',
          '#2F3E8F',
          '#1F6BAE',
          '#2FAF9F',
        ]}
        locations={[0, 0.35, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.logoContainer}>
        <Image
          source={require('@assets/images/app/splash-icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2F3E8F',
  },
  logoContainer: {
    width: 120,
    height: 120,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
  },
});
