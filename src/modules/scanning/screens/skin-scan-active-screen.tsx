import { useEffect, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const assets = {
  live: require('@assets/images/scanning/live.svg'),
  back: require('@assets/images/scanning/scan-back.svg'),
  check: require('@assets/images/scanning/scan-check.svg'),
  info: require('@assets/images/scanning/scan-info.svg'),
} as const;

const steps = [
  { label: 'Detecting face', state: 'done' },
  { label: 'Analyzing pores', state: 'active' },
  { label: 'Checking hydration', state: 'pending' },
  { label: 'UV damage analysis', state: 'pending' },
] as const;

function ScanIcon({
  source,
  width,
  height,
}: {
  source: number;
  width: number;
  height: number;
}) {
  return (
    <Image
      source={source}
      style={{ width, height }}
      contentFit="fill"
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  );
}

export default function SkinScanActiveScreen() {
  const insets = useSafeAreaInsets();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const askedForCamera = useRef(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  useEffect(() => {
    if (askedForCamera.current || !permission || permission.granted || !permission.canAskAgain) {
      return;
    }
    askedForCamera.current = true;
    requestPermission();
  }, [permission, requestPermission]);

  async function takePhoto() {
    if (!cameraRef.current || !cameraReady || capturing) {
      return;
    }
    setCapturing(true);
    try {
      const picture = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      if (picture?.uri) {
        setPhotoUri(picture.uri);
        router.push({
          pathname: '/scanning/skin-scan-details',
          params: { photo: picture.uri },
        });
      }
    } finally {
      setCapturing(false);
    }
  }

  function retakePhoto() {
    setPhotoUri(null);
    setCameraReady(false);
  }

  return (
    <LinearGradient
      colors={['#FDFBFF', '#FAF6FF', '#FFF4FB']}
      locations={[0.08, 0.58, 0.92]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.8 }}
      style={styles.screen}
    >
      <StatusBar style="dark" />
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.navRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <ScanIcon source={assets.back} width={17.9963} height={17.9963} />
          </Pressable>
          <View style={styles.liveBadge}>
            <ScanIcon source={assets.live} width={12} height={12} />
            <Text style={styles.liveLabel}>Live</Text>
          </View>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Skin Intelligence Scan</Text>
          <Text style={styles.subtitle}>Powered by Dermatologist protocol</Text>
        </View>
        <View style={styles.scanner}>
          <View style={styles.oval} collapsable={false}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.camera} contentFit="cover" />
            ) : permission?.granted ? (
              <CameraView
                ref={cameraRef}
                style={styles.camera}
                facing="front"
                mirror
                onCameraReady={() => setCameraReady(true)}
              />
            ) : (
              <View style={styles.cameraFallback}>
                <Text style={styles.cameraFallbackText}>
                  {permission && !permission.canAskAgain
                    ? 'Camera access is off. Enable it in Settings to scan your skin.'
                    : 'Allow camera access to scan your skin.'}
                </Text>
                {permission && !permission.granted ? (
                  <Pressable
                    accessibilityRole="button"
                    onPress={requestPermission}
                    style={({ pressed }) => [styles.cameraAllow, pressed && styles.pressed]}
                  >
                    <Text style={styles.cameraAllowLabel}>Allow camera</Text>
                  </Pressable>
                ) : null}
              </View>
            )}
          </View>
          {permission?.granted ? (
            photoUri ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Retake photo"
                onPress={retakePhoto}
                style={({ pressed }) => [styles.retake, pressed && styles.pressed]}
              >
                <Text style={styles.retakeLabel}>Retake</Text>
              </Pressable>
            ) : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Take photo"
                disabled={!cameraReady || capturing}
                onPress={takePhoto}
                style={({ pressed }) => [
                  styles.shutter,
                  (!cameraReady || capturing) && styles.shutterDisabled,
                  pressed && cameraReady && styles.pressed,
                ]}
              >
                <View style={styles.shutterCore} />
              </Pressable>
            )
          ) : null}
          <View style={styles.statusBlock}>
            <Text style={styles.statusTitle}>
              {photoUri ? 'Photo captured' : capturing ? 'Capturing...' : 'Scanning your skin...'}
            </Text>
            <Text style={styles.statusBody}>
              {photoUri ? 'Retake if you want another shot' : 'AI analyzing depth layers'}
            </Text>
          </View>
        </View>

        <View style={styles.checklist}>
          {steps.map((step) => (
            <View key={step.label} style={styles.step}>
              {step.state === 'done' ? (
                <View style={[styles.indicator, styles.indicatorDone]}>
                  <ScanIcon source={assets.check} width={14} height={14} />
                </View>
              ) : null}
              {step.state === 'active' ? (
                <View style={[styles.indicator, styles.indicatorActive]}>
                  <View style={styles.activeDot} />
                </View>
              ) : null}
              {step.state === 'pending' ? <View style={[styles.indicator, styles.indicatorPending]} /> : null}
              <Text
                style={[
                  styles.stepLabel,
                  step.state === 'pending' ? styles.stepLabelPending : styles.stepLabelActive,
                  step.state === 'done' && styles.stepLabelDone,
                ]}
              >
                {step.label}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.bottom}>
          <View style={styles.tip}>
            <ScanIcon source={assets.info} width={16} height={16} />
            <Text style={styles.tipLabel}>Keep your face still and well-lit</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancel Scan"
            onPress={() => router.back()}
            style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
          >
            <Text style={styles.cancelLabel}>Cancel Scan</Text>
          </Pressable>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scroll: {
    alignItems: 'center',
  },
  header: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: '#FDFBFF',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 0.531,
    borderColor: '#F3E8FF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 1,
  },
  liveBadge: {
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  liveLabel: {
    color: '#DC2626',
    fontSize: 11,
    fontWeight: '500',
  },
  titleBlock: {
    width: '100%',
    alignItems: 'center',
    gap: 6,
    marginTop: 24,
    paddingHorizontal: 20,
  },
  title: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  scanner: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 48,
    gap: 32,
  },
  oval: {
    width: 312,
    height: 410,
    borderRadius: 187.19,
    overflow: 'hidden',
    backgroundColor: '#EDE9FE',
  },
  camera: {
    width: 312,
    height: 410,
  },
  cameraFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 12,
  },
  cameraFallbackText: {
    color: '#374151',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  cameraAllow: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#7C3AED',
  },
  cameraAllowLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  shutter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  shutterCore: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#7C3AED',
  },
  shutterDisabled: {
    opacity: 0.4,
  },
  retake: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#7C3AED',
  },
  retakeLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  statusBlock: {
    alignItems: 'center',
    gap: 8,
  },
  statusTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
  },
  statusBody: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '400',
  },
  checklist: {
    width: '100%',
    paddingHorizontal: 40,
    gap: 20,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  indicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorDone: {
    backgroundColor: '#10B981',
  },
  indicatorActive: {
    backgroundColor: '#6B4EFF',
  },
  indicatorPending: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  stepLabel: {
    fontSize: 14,
  },
  stepLabelDone: {
    color: '#1A1A1A',
    fontWeight: '600',
  },
  stepLabelActive: {
    color: '#111827',
    fontWeight: '600',
  },
  stepLabelPending: {
    color: '#374151',
    fontWeight: '500',
  },
  bottom: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 64,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#E9D5FF',
  },
  tipLabel: {
    color: '#6B7280',
    fontSize: 13,
    fontWeight: '500',
  },
  cancel: {
    marginTop: 32,
  },
  cancelLabel: {
    color: '#FF0707',
    fontSize: 16,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.75,
  },
});
