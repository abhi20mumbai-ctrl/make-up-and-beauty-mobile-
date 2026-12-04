import { useState } from 'react';
import { Image, type ImageSource } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Navbar } from '@/components/navbar';
import { UploadPhotoSheet } from '@/modules/scanning/components/upload-photo-sheet';

const CATEGORY_ICON = { width: 12.9978, height: 12.9978 } as const;

const assets = {
  face: require('@assets/images/scanning/ico-face.svg'),
  skin: require('@assets/images/scanning/ico-skin.svg'),
  body: require('@assets/images/scanning/ico-body.svg'),
  hair: require('@assets/images/scanning/ico-hair.svg'),
  fashion: require('@assets/images/scanning/ico-fashion.svg'),
  makeup: require('@assets/images/scanning/ico-makeup.svg'),
  jewelry: require('@assets/images/scanning/ico-jewelry.svg'),
  wedding: require('@assets/images/scanning/ico-wedding.svg'),
  fullMakeover: require('@assets/images/scanning/ico-full-makeover.svg'),
  ringOuter: require('@assets/images/scanning/ring-outer.png'),
  ringMiddle: require('@assets/images/scanning/ring-middle.png'),
  ringInner: require('@assets/images/scanning/ring-inner.svg'),
  faceSilhouette: require('@assets/images/scanning/face-silhouette.png'),
  target: require('@assets/images/scanning/target.svg'),
  sparkles: require('@assets/images/scanning/sparkles.svg'),
  droplet: require('@assets/images/scanning/droplet.svg'),
  sun: require('@assets/images/scanning/sun.svg'),
  palette: require('@assets/images/scanning/palette.svg'),
  activity: require('@assets/images/scanning/activity.svg'),
  shield: require('@assets/images/scanning/shield.svg'),
  sparklesSmall: require('@assets/images/scanning/sparkles-small.svg'),
  sunTip: require('@assets/images/scanning/sun-tip.svg'),
  smartphone: require('@assets/images/scanning/smartphone.svg'),
  user: require('@assets/images/scanning/user.svg'),
  moon: require('@assets/images/scanning/moon.svg'),
  sliders: require('@assets/images/scanning/sliders.svg'),
  lock: require('@assets/images/scanning/lock.svg'),
  users: require('@assets/images/scanning/users.svg'),
  shieldCheck: require('@assets/images/scanning/shield-check.svg'),
  qrScan: require('@assets/images/scanning/qr-scan.svg'),
  arrowRight: require('@assets/images/scanning/arrow-right.svg'),
  upload: require('@assets/images/scanning/upload.svg'),
  lockSmall: require('@assets/images/scanning/lock-small.svg'),
  lightbulb: require('@assets/images/scanning/lightbulb.svg'),
} as const;

type ScanCategory = 'face' | 'skin' | 'body' | 'hair' | 'fashion' | 'makeup' | 'jewelry' | 'wedding' | 'full-makeover';
type ScanMode = 'face-analysis' | 'spot-check' | 'deep-scan';

const categories: { id: ScanCategory; label: string; icon: ImageSource }[] = [
  { id: 'face', label: 'Face', icon: assets.face },
  { id: 'skin', label: 'Skin', icon: assets.skin },
  { id: 'body', label: 'Body', icon: assets.body },
  { id: 'hair', label: 'Hair', icon: assets.hair },
  { id: 'fashion', label: 'Fashion', icon: assets.fashion },
  { id: 'makeup', label: 'Makeup', icon: assets.makeup },
  { id: 'jewelry', label: 'Jewelry', icon: assets.jewelry },
  { id: 'wedding', label: 'Wedding', icon: assets.wedding },
  { id: 'full-makeover', label: 'Full Makeover', icon: assets.fullMakeover },
];

const modes: { id: ScanMode; label: string }[] = [
  { id: 'face-analysis', label: 'Face Analysis' },
  { id: 'spot-check', label: 'Spot Check' },
  { id: 'deep-scan', label: 'Deep Scan' },
];

const detections: {
  title: string;
  detail: string;
  icon: ImageSource;
  colors: readonly [string, string];
}[] = [
  { title: 'Acne & Pores', detail: '12 sub-markers', icon: assets.sparkles, colors: ['#F4A7B9', '#E8728A'] },
  { title: 'Hydration', detail: '8 sub-markers', icon: assets.droplet, colors: ['#A8D8EA', '#7EC8C8'] },
  { title: 'Dark Spots', detail: '6 sub-markers', icon: assets.sun, colors: ['#C5A5FB', '#A06DF7'] },
  { title: 'Skin Tone', detail: '15 sub-markers', icon: assets.palette, colors: ['#D4A0B0', '#C07090'] },
  { title: 'Wrinkles', detail: '10 sub-markers', icon: assets.activity, colors: ['#A8C8B0', '#88B898'] },
  { title: 'UV Damage', detail: '9 sub-markers', icon: assets.shield, colors: ['#C8A8D8', '#A888C8'] },
];

const steps = [
  {
    number: '01',
    title: 'Position Your Face',
    body: 'Center face within the ring. Ensure your full face is visible.',
  },
  {
    number: '02',
    title: 'AI Scans 47 Markers',
    body: 'Real-time detection across pores, tone, texture and more in seconds.',
  },
  {
    number: '03',
    title: 'Get Your Report',
    body: 'Detailed skin health score, trend tracking, and expert recommendations.',
  },
];

const tips: { title: string; body: string; icon: ImageSource; width: number; height: number }[] = [
  {
    title: 'Natural or bright lighting',
    body: 'Avoid harsh shadows on your face',
    icon: assets.sunTip,
    width: 16,
    height: 16,
  },
  {
    title: 'Hold phone at eye level',
    body: 'Keep 30-40cm from your face',
    icon: assets.smartphone,
    width: 16,
    height: 16,
  },
  {
    title: 'Remove makeup & glasses',
    body: 'Clean skin gives 40% better results',
    icon: assets.user,
    width: 16,
    height: 16,
  },
  {
    title: "Don't squint or tilt",
    body: 'Neutral expression, eyes open naturally',
    icon: assets.moon,
    width: 16,
    height: 16,
  },
  {
    title: 'No filters or AR effects',
    body: 'Disable camera filters before scanning',
    icon: assets.sliders,
    width: 16,
    height: 16,
  },
];

const stats: { label: string; icon: ImageSource }[] = [
  { label: '256-bit Encrypted', icon: assets.lock },
  { label: '5,000+ Scans/Day', icon: assets.users },
  { label: 'Dermatologist Validated', icon: assets.shieldCheck },
];

function ScanIcon({
  source,
  width,
  height,
}: {
  source: ImageSource;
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

export default function RealTimeScannerScreen() {
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<ScanCategory>('skin');
  const [mode, setMode] = useState<ScanMode>('face-analysis');
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <LinearGradient
      colors={['#FDFBFF', '#FAF6FF', '#FFF4FB']}
      locations={[0.08, 0.58, 0.92]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.45 }}
      style={styles.screen}
    >
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Navbar onBackPress={() => router.back()} backgroundColor="#FFFFFF" />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 24 }]}
      >
        <ScrollView
          horizontal
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {categories.map((item) => {
            const selected = item.id === category;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setCategory(item.id)}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <ScanIcon source={item.icon} width={CATEGORY_ICON.width} height={CATEGORY_ICON.height} />
                <Text style={styles.chipLabel}>{item.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.readyBadge}>
              <View style={styles.readyDot} />
              <Text style={styles.readyLabel}>AI READY · 47 Markers Active</Text>
            </View>
            <Text style={styles.cardTitle}>Skin Intelligence Scan</Text>
            <Text style={styles.cardSubtitle}>Powered by Dermatologist protocol</Text>
          </View>

          <View style={styles.scanner}>
            <View style={styles.ring}>
              <Image source={assets.ringOuter} style={styles.ringOuter} contentFit="fill" />
              <Image source={assets.ringMiddle} style={styles.ringMiddle} contentFit="fill" />
              <View style={styles.ringInner}>
                <ScanIcon source={assets.ringInner} width={160} height={160} />
              </View>
              <View style={styles.faceShadow}>
                <Image source={assets.faceSilhouette} style={styles.face} contentFit="cover" />
              </View>
              <View style={[styles.marker, styles.markerNorth]} />
              <View style={[styles.marker, styles.markerEast]} />
              <View style={[styles.marker, styles.markerSouth]} />
              <View style={[styles.marker, styles.markerWest]} />
              <LinearGradient
                colors={['#7C3AED', '#6D3BFF', 'rgba(109,59,255,0.12)']}
                locations={[0, 0.55, 1]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.scanLine}
              />
            </View>
            <View style={styles.annotations}>
              {['UV ZONE', 'PORE MAP', 'HYDRATION'].map((label) => (
                <View key={label} style={styles.annotation}>
                  <Text style={styles.annotationLabel}>{label}</Text>
                </View>
              ))}
            </View>
            <View style={styles.positionChip}>
              <ScanIcon source={assets.target} width={16} height={16} />
              <Text style={styles.positionLabel}>Position face here</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionLabelRow}>
              <Text style={styles.sectionLabel}>Scan mode</Text>
              <View style={styles.proTag}>
                <Text style={styles.proTagLabel}>PRO</Text>
              </View>
            </View>
            <View style={styles.modeTrack}>
              <ScrollView
                horizontal
                nestedScrollEnabled
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.modes}
              >
              {modes.map((item) => {
                const selected = item.id === mode;
                return (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setMode(item.id)}
                  >
                    {selected ? (
                      <LinearGradient
                        colors={['#9810FA', '#E60076']}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={styles.modeSelected}
                      >
                        <Text style={styles.modeSelectedLabel}>{item.label}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={styles.mode}>
                        <Text style={styles.modeLabel}>{item.label}</Text>
                      </View>
                    )}
                  </Pressable>
                );
              })}
              </ScrollView>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>What we detect</Text>
            <View style={styles.detectGrid}>
              {[0, 1, 2].map((row) => (
                <View key={row} style={styles.detectRow}>
                  {detections.slice(row * 2, row * 2 + 2).map((item) => (
                    <View key={item.title} style={styles.detectCard}>
                      <LinearGradient
                        colors={item.colors}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={styles.detectIcon}
                      >
                        <ScanIcon source={item.icon} width={20} height={20} />
                      </LinearGradient>
                      <Text style={styles.detectTitle}>{item.title}</Text>
                      <Text style={styles.detectDetail}>{item.detail}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.howLabel}>How it works</Text>
            <View style={styles.steps}>
              {steps.map((step, index) => (
                <View key={step.number} style={styles.step}>
                  <View style={styles.stepRail}>
                    <LinearGradient
                      colors={['#864CFF', '#AB78FF']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.stepBadge}
                    >
                      <Text style={styles.stepNumber}>{step.number}</Text>
                    </LinearGradient>
                    {index < steps.length - 1 ? <View style={styles.stepLine} /> : null}
                  </View>
                  <View style={styles.stepCopy}>
                    <Text style={styles.stepTitle}>{step.title}</Text>
                    <Text style={styles.stepBody}>{step.body}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.tipsHeader}>
              <View style={styles.tipsTitleRow}>
                <Text style={styles.tipsTitle}>Get the best results</Text>
                <ScanIcon source={assets.sparklesSmall} width={18} height={18} />
              </View>
              <View style={styles.tipsBadge}>
                <Text style={styles.tipsBadgeLabel}>Tips</Text>
              </View>
            </View>
            <View style={styles.tipsCard}>
              {tips.map((tip) => (
                <View key={tip.title} style={styles.tip}>
                  <View style={styles.tipIcon}>
                    <ScanIcon source={tip.icon} width={tip.width} height={tip.height} />
                  </View>
                  <View style={styles.tipCopy}>
                    <Text style={styles.tipTitle}>{tip.title}</Text>
                    <Text style={styles.tipBody}>{tip.body}</Text>
                  </View>
                </View>
              ))}
            </View>
            <View style={styles.stats}>
              {stats.map((stat) => (
                <View key={stat.label} style={styles.stat}>
                  <ScanIcon source={stat.icon} width={14} height={14} />
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Begin Skin Scan"
              onPress={() => router.push('/scanning/skin-scan-active')}
              style={({ pressed }) => [styles.primaryShadow, pressed && styles.pressed]}
            >
              <LinearGradient
                colors={['#7C3AED', '#6D3BFF']}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.primaryButton}
              >
                <ScanIcon source={assets.qrScan} width={24} height={24} />
                <Text style={styles.primaryLabel}>Begin Skin Scan</Text>
                <ScanIcon source={assets.arrowRight} width={18} height={18} />
              </LinearGradient>
            </Pressable>
            <Text style={styles.or}>or</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Upload a Photo instead"
              onPress={() => setUploadOpen(true)}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
            >
              <ScanIcon source={assets.upload} width={20} height={20} />
              <Text style={styles.secondaryLabel}>Upload a Photo instead</Text>
            </Pressable>
          </View>

          <View style={styles.privacy}>
            <ScanIcon source={assets.lockSmall} width={14} height={14} />
            <Text style={styles.privacyLabel}>
              Photos never leave your device · Not stored on servers
            </Text>
          </View>
        </View>

        <View style={styles.proTip}>
          <View style={styles.proTipAccent} />
          <View style={styles.proTipCopy}>
            <View style={styles.proTipTitleRow}>
              <View style={styles.proTipIcon}>
                <ScanIcon source={assets.lightbulb} width={14.4} height={14.4} />
              </View>
              <Text style={styles.proTipTitle}>Pro Tip for Best Results</Text>
            </View>
            <Text style={styles.proTipBody}>
              For the most accurate full-body fashion and makeover styling, upload a full-length photo in natural lighting.
            </Text>
            <Pressable accessibilityRole="link" style={({ pressed }) => pressed && styles.pressed}>
              <Text style={styles.proTipLink}>Learn more ›</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <UploadPhotoSheet visible={uploadOpen} onClose={() => setUploadOpen(false)} />
    </LinearGradient>
  );
}

const cardShadow: ViewStyle = {
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#FFFFFF',
  borderRadius: 20,
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.04,
  shadowRadius: 8,
  elevation: 2,
};

const glass: StyleProp<ViewStyle> = {
  backgroundColor: 'rgba(255,255,255,0.8)',
  borderWidth: 1,
  borderColor: '#FFFFFF',
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(188,201,199,0.3)',
  },
  scroll: {
    gap: 0,
  },
  chips: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    height: 29,
    paddingHorizontal: 13,
    borderRadius: 999,
    backgroundColor: 'rgba(124,58,237,0.09)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipSelected: {
    backgroundColor: 'rgba(124,58,237,0.18)',
  },
  chipLabel: {
    color: '#7C3AED',
    fontSize: 11.5,
    lineHeight: 17,
    fontWeight: '400',
  },
  card: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(100,116,139,0.24)',
    borderRadius: 32,
    paddingTop: 16,
    paddingBottom: 32,
    paddingHorizontal: 16,
    gap: 24,
  },
  cardHeader: {
    gap: 12,
  },
  readyBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#7C3AED',
    backgroundColor: '#FFFFFF',
  },
  readyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#7C3AED',
    shadowColor: '#E8728A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  readyLabel: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500',
  },
  cardTitle: {
    color: '#171D1C',
    fontSize: 20,
    fontWeight: '600',
  },
  cardSubtitle: {
    marginTop: -6,
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500',
  },
  scanner: {
    alignItems: 'center',
    gap: 14,
  },
  ring: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringOuter: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 220,
    height: 220,
    opacity: 0.35,
  },
  ringMiddle: {
    position: 'absolute',
    top: 15,
    left: 15,
    width: 190,
    height: 190,
    opacity: 0.25,
  },
  ringInner: {
    position: 'absolute',
    top: 30,
    left: 30,
    width: 160,
    height: 160,
  },
  faceShadow: {
    position: 'absolute',
    top: 18,
    left: 18,
    width: 184,
    height: 184,
    borderRadius: 92,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  face: {
    width: 184,
    height: 184,
    borderRadius: 92,
  },
  marker: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 4,
    backgroundColor: 'rgba(109,59,255,0.12)',
    shadowColor: '#E8728A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  markerNorth: {
    top: -12,
    left: 101,
  },
  markerEast: {
    right: -12,
    top: 101,
  },
  markerSouth: {
    bottom: -12,
    left: 101,
  },
  markerWest: {
    left: -12,
    top: 101,
  },
  scanLine: {
    position: 'absolute',
    top: 109,
    left: 18,
    width: 184,
    height: 2,
    borderRadius: 1,
    opacity: 0.9,
  },
  annotations: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  annotation: {
    ...glass,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  annotationLabel: {
    color: '#62748E',
    fontSize: 11,
    fontWeight: '500',
  },
  positionChip: {
    ...glass,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  positionLabel: {
    color: '#62748E',
    fontSize: 13,
    fontWeight: '500',
  },
  section: {
    gap: 12,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionLabel: {
    color: '#9278C9',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.88,
    textTransform: 'uppercase',
  },
  proTag: {
    backgroundColor: '#D97706',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  proTagLabel: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
  },
  modeTrack: {
    ...glass,
    borderRadius: 999,
    padding: 4,
  },
  modes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  mode: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  modeSelected: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 999,
    shadowColor: '#E8728A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 11,
    elevation: 3,
  },
  modeLabel: {
    color: '#45556C',
    fontSize: 13,
    fontWeight: '600',
  },
  modeSelectedLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  detectGrid: {
    gap: 12,
  },
  detectRow: {
    flexDirection: 'row',
    gap: 12,
  },
  detectCard: {
    ...cardShadow,
    flex: 1,
    padding: 14,
    gap: 10,
  },
  detectIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detectTitle: {
    color: '#171D1C',
    fontSize: 13,
    fontWeight: '700',
  },
  detectDetail: {
    color: '#62748E',
    fontSize: 12,
    fontWeight: '400',
  },
  howLabel: {
    color: '#7C3AED',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.88,
    textTransform: 'uppercase',
  },
  steps: {
    gap: 12,
  },
  step: {
    flexDirection: 'row',
    gap: 12,
  },
  stepRail: {
    width: 28,
    alignItems: 'center',
    gap: 6,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  stepLine: {
    width: 2,
    height: 28,
    borderRadius: 1,
    backgroundColor: '#DDD6F5',
  },
  stepCopy: {
    flex: 1,
    gap: 4,
  },
  stepTitle: {
    color: '#171D1C',
    fontSize: 14,
    fontWeight: '700',
  },
  stepBody: {
    color: '#62748E',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tipsTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tipsTitle: {
    color: '#171D1C',
    fontSize: 14,
    fontWeight: '700',
  },
  tipsBadge: {
    backgroundColor: '#10B981',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tipsBadgeLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  tipsCard: {
    ...cardShadow,
    padding: 14,
    gap: 10,
  },
  tip: {
    flexDirection: 'row',
    gap: 10,
  },
  tipIcon: {
    width: 28,
    height: 28,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  tipCopy: {
    flex: 1,
    gap: 2,
  },
  tipTitle: {
    color: '#171D1C',
    fontSize: 13,
    fontWeight: '700',
  },
  tipBody: {
    color: '#566580',
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '400',
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(124,58,237,0.05)',
    borderWidth: 0.4,
    borderColor: '#7C3AED',
  },
  statLabel: {
    color: '#7C3AED',
    fontSize: 12,
    fontWeight: '600',
  },
  actions: {
    gap: 12,
    alignItems: 'center',
  },
  primaryShadow: {
    width: '100%',
    borderRadius: 16,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
  },
  primaryButton: {
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  or: {
    color: '#62748E',
    fontSize: 13,
    fontWeight: '600',
  },
  secondaryButton: {
    width: '100%',
    height: 56,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  secondaryLabel: {
    color: '#7C3AED',
    fontSize: 15,
    fontWeight: '700',
  },
  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  privacyLabel: {
    flexShrink: 1,
    color: '#62748E',
    fontSize: 11,
    textAlign: 'center',
    opacity: 0.85,
  },
  proTip: {
    marginHorizontal: 16,
    marginTop: 32,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  proTipAccent: {
    width: 4,
    borderRadius: 2,
    backgroundColor: '#6005FB',
  },
  proTipCopy: {
    flex: 1,
    gap: 8,
  },
  proTipTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  proTipIcon: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proTipTitle: {
    color: '#1F2937',
    fontSize: 13,
    fontWeight: '700',
  },
  proTipBody: {
    color: '#6B7280',
    fontSize: 13,
    lineHeight: 18,
  },
  proTipLink: {
    color: '#7C3AED',
    fontSize: 13,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
});
