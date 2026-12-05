import { useState, type ReactNode } from 'react';
import { Image, type ImageSource } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Navbar } from '@/components/navbar';

const details = {
  compare: require('@assets/images/scanning/details/compare.svg'),
  divider: require('@assets/images/scanning/details/divider.svg'),
  camera: require('@assets/images/scanning/details/camera.svg'),
  undo: require('@assets/images/scanning/details/undo.svg'),
  bolt: require('@assets/images/scanning/details/bolt.svg'),
  concierge: require('@assets/images/scanning/details/concierge.svg'),
  chevron: require('@assets/images/scanning/details/chevron.svg'),
  star: require('@assets/images/scanning/details/star.svg'),
  checkFill: require('@assets/images/scanning/details/check-fill.svg'),
  sparkles: require('@assets/images/scanning/details/sparkles.svg'),
  checkLine: require('@assets/images/scanning/details/check-line.svg'),
  bridal: require('@assets/images/scanning/details/bridal.png'),
  aisha: require('@assets/images/scanning/details/aisha.png'),
  priceLine: require('@assets/images/scanning/details/price-line.svg'),
  calendar: require('@assets/images/scanning/details/calendar.svg'),
  verified: require('@assets/images/scanning/details/verified.svg'),
  starGold: require('@assets/images/scanning/details/star-gold.svg'),
  clock: require('@assets/images/scanning/details/clock.svg'),
  external: require('@assets/images/scanning/details/external.svg'),
  quote: require('@assets/images/scanning/details/quote.svg'),
  walk: require('@assets/images/scanning/details/walk.svg'),
  blob: require('@assets/images/scanning/details/blob.svg'),
  inventory: require('@assets/images/scanning/details/inventory.svg'),
  bag: require('@assets/images/scanning/details/bag.svg'),
  hybrid: require('@assets/images/scanning/details/hybrid.svg'),
  chevronUp: require('@assets/images/scanning/details/chevron-up.svg'),
  book: require('@assets/images/scanning/details/book.svg'),
  cart: require('@assets/images/scanning/details/cart.svg'),
  saved: require('@assets/images/scanning/details/saved.svg'),
  softGlam: require('@assets/images/scanning/details/soft-glam.png'),
  priya: require('@assets/images/scanning/details/priya.png'),
  anil: require('@assets/images/scanning/details/anil.png'),
  vitamin: require('@assets/images/scanning/details/vitamin.png'),
  dermal: require('@assets/images/scanning/details/dermal.png'),
  hydration: require('@assets/images/scanning/details/hydration.png'),
  hdBridal: require('@assets/images/scanning/details/hd-bridal.png'),
  face: require('@assets/images/scanning/details/face-placeholder.png'),
  faceShape: require('@assets/images/scanning/details/face-shape.svg'),
  forehead: require('@assets/images/scanning/details/forehead.svg'),
  mark: require('@assets/images/scanning/details/mark.svg'),
  eye: require('@assets/images/scanning/details/eye.svg'),
  ruler: require('@assets/images/scanning/details/ruler.svg'),
  waves: require('@assets/images/scanning/details/waves.svg'),
  volume: require('@assets/images/scanning/details/volume.svg'),
  wind: require('@assets/images/scanning/details/wind.svg'),
  palette: require('@assets/images/scanning/details/palette.svg'),
  circleX: require('@assets/images/scanning/details/circle-x.svg'),
  smile: require('@assets/images/scanning/details/smile.svg'),
  alertTriangle: require('@assets/images/scanning/details/alert-triangle.svg'),
} as const;

const categories = ['Face', 'Skin', 'Body', 'Hair', 'Nail', 'Makeup', 'Jewelry', 'Wedding', 'Full Makeover'];
const filters = ['Foundation', 'Concealer', 'Blush', 'Contour', 'Highlighter', 'Eyeliner', 'Eyeshadow', 'Lips'];

type AnalysisCard = {
  label: string;
  value: string;
  confidence: string;
  colors?: readonly [string, string];
  color?: string;
  icon?: ImageSource;
  wide?: boolean;
};

const analyses: AnalysisCard[] = [
  { label: 'Skin Tone', value: 'Fair', confidence: '94%', colors: ['#7C3AED', '#0099FF'] },
  { label: 'Skin Undertone', value: 'Warm', confidence: '96%', colors: ['#FF0092', '#5E00FF'] },
  { label: 'Skin Type', value: 'Combination', confidence: '91%', colors: ['#0099FF', '#0000DD'] },
  { label: 'Skin Texture', value: 'Dry', confidence: '89%', colors: ['#7700F9', '#BB00FF'] },
  { label: 'Dark Spots', value: 'Minimal', confidence: '97%', colors: ['#0099FF', '#5E00FF'] },
  { label: 'Skin Condition', value: 'Pigmentation', confidence: '92%', colors: ['#7700F9', '#0000DD'] },
  { label: 'Wrinkles', value: 'Fine Lines', confidence: '85%', colors: ['#FF0092', '#5E00FF'] },
  { label: 'UV Damage', value: 'Moderate', confidence: '93%', colors: ['#0099FF', '#BB00FF'] },
  { label: 'Hydration', value: 'Hydrated', confidence: '90%', colors: ['#0000DD', '#5E00FF'], wide: true },
];

const faceAnalyses: AnalysisCard[] = [
  { label: 'Face Shape', value: 'Oval', confidence: '89%', color: '#7C3AED', icon: details.faceShape },
  { label: 'Forehead Type', value: 'Broad', confidence: '82%', color: '#14B8A6', icon: details.forehead },
  { label: 'Chin Type', value: 'Pointed', confidence: '91%', color: '#6810FF', icon: details.mark },
  { label: 'Nose Type', value: 'Straight', confidence: '87%', color: '#10B981', icon: details.mark },
  { label: 'Eye Type', value: 'Almond', confidence: '93%', color: '#3B82F6', icon: details.eye },
  { label: 'Jawline Type', value: 'Defined', confidence: '95%', color: '#EC4899', icon: details.mark },
];

const hairAnalyses: AnalysisCard[] = [
  { label: 'Hair Length', value: 'Medium', confidence: '94%', color: '#7C3AED', icon: details.ruler },
  { label: 'Hair Type', value: 'Wavy', confidence: '88%', color: '#14B8A6', icon: details.waves },
  { label: 'Hair Density', value: 'Medium', confidence: '91%', color: '#6810FF', icon: details.mark },
  { label: 'Hair Volume', value: 'Medium', confidence: '87%', color: '#10B981', icon: details.volume },
  { label: 'Hair Condition', value: 'Frizzy', confidence: '93%', color: '#3B82F6', icon: details.wind },
  { label: 'Hair Color', value: 'Brown', confidence: '95%', color: '#EC4899', icon: details.palette },
  { label: 'Hair porosity', value: 'Low', confidence: '93%', color: '#5201DE', icon: details.wind },
  { label: 'Hair texture', value: 'Fine', confidence: '95%', color: '#A78BFA', icon: details.palette },
];

const faceDetails = [
  {
    title: 'Beard & Facial Hair',
    label: 'Beard Type',
    value: 'Short Beard',
    confidence: '78%',
    chips: ['Clean Shave', 'Stubble', 'Full Beard', 'Patchy', 'Moustache'],
    facts: [
      ['Beard Density', 'Medium'],
      ['Recommendation', 'Angular Trim'],
    ],
  },
  {
    title: 'Lips Analysis',
    label: 'Lips Type',
    value: 'Full Lips',
    confidence: '90%',
    color: '#EC4899',
    icon: details.circleX,
    chips: ['Dry Lips Detected', 'Pigmentation', 'Cracked Lips'],
    alert: true,
  },
  {
    title: 'Eyebrow Analysis',
    label: 'Eyebrow Type',
    value: 'Arched Eyebrows',
    confidence: '88%',
    chips: ['Thick', 'Thin', 'Straight', 'Uneven', 'Sparse'],
  },
  {
    title: 'Teeth / Smile Scan',
    label: 'Smile Scan',
    value: 'Smile Symmetry: Good',
    confidence: '84%',
    color: '#10B981',
    icon: details.smile,
    chips: ['Yellowing Detected', 'Minor Alignment Issue'],
    alert: true,
    note: 'Scan your smile intentionally for full report',
  },
  {
    title: 'Scalp Analysis',
    label: 'Scalp Health',
    value: 'Healthy Scalp',
    confidence: '76%',
    chips: ['Oily Scalp', 'Hair Thinning', 'Dandruff Check', 'Dry Scalp', 'Patchy Loss'],
  },
] as const;

type ProductStatus = 'in-use' | 'selected' | 'revert' | 'swap';
type ProductRow = {
  name: string;
  detail: string;
  price: string;
  save?: string;
  status: ProductStatus;
  highlighted: boolean;
  image: ImageSource;
};

const products: { title: string; badge?: string; rows: ProductRow[] }[] = [
  {
    title: 'Foundation',
    badge: 'Skin Tone: Warm',
    rows: [
      { name: 'Huda Beauty FauxFilter', detail: 'Flawless Full Coverage', price: '₹3,300', status: 'in-use', highlighted: true, image: require('@assets/images/scanning/details/foundation-1.png') },
      { name: 'Maybelline Fit Me', detail: 'Same Shade Match', price: '₹600', save: 'Save ₹2,700', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/foundation-2.png') },
      { name: 'MAC Studio Fix Fluid', detail: 'Natural Finish', price: '₹2,200', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/foundation-3.png') },
    ],
  },
  {
    title: 'Concealer',
    badge: 'Skin Condition: Pigmentation',
    rows: [
      { name: 'Tarte Shape Tape', detail: 'Brightening & Coverage', price: '₹2,800', status: 'revert', highlighted: false, image: require('@assets/images/scanning/details/concealer-1.png') },
      { name: 'L.A. Girl HD Pro', detail: 'Same Shade Match', price: '₹700', save: 'Save ₹2,100', status: 'selected', highlighted: true, image: require('@assets/images/scanning/details/concealer-2.png') },
      { name: 'NARS Radiant Creamy', detail: 'Soft Focus Finish', price: '₹2,000', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/concealer-3.png') },
    ],
  },
  {
    title: 'Eyeshadow Palette',
    rows: [
      { name: 'Anastasia Beverly Hills Soft Glam', detail: 'Classic Bridal Eyes', price: '₹4,500', status: 'in-use', highlighted: true, image: require('@assets/images/scanning/details/eyeshadow-1.png') },
      { name: 'Makeup Revolution Re-Loaded', detail: 'Same Shade Range', price: '₹650', save: 'Save ₹3,850', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/eyeshadow-2.png') },
      { name: 'Urban Decay Naked', detail: 'Iconic Neutrals', price: '₹3,200', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/eyeshadow-3.png') },
    ],
  },
  {
    title: 'Eyeliner',
    rows: [
      { name: 'Bobbi Brown Gel Eyeliner', detail: 'Smudge-proof Definition', price: '₹2,400', status: 'in-use', highlighted: true, image: require('@assets/images/scanning/details/eyeliner-1.png') },
      { name: 'Inglot AMC Eyeliner Gel 77', detail: 'Same Black Shade', price: '₹1,600', save: 'Save ₹800', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/eyeliner-2.png') },
      { name: 'MAC Fluidline Gel', detail: 'Precise Liner', price: '₹1,800', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/eyeliner-3.png') },
    ],
  },
  {
    title: 'Mascara',
    rows: [
      { name: 'Too Faced Better Than Sex Waterproof', detail: 'Voluminous Lashes', price: '₹2,300', status: 'in-use', highlighted: true, image: require('@assets/images/scanning/details/mascara-1.png') },
      { name: "L'Oreal Lash Paradise", detail: 'Same Volume', price: '₹800', save: 'Save ₹1,500', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/mascara-2.png') },
      { name: 'Urban Decay Perversion', detail: 'Intense Drama', price: '₹1,800', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/mascara-3.png') },
    ],
  },
  {
    title: 'Blush',
    rows: [
      { name: 'NARS Radiant Creamy', detail: 'Natural Flush', price: '₹3,300', status: 'in-use', highlighted: true, image: require('@assets/images/scanning/details/blush-1.png') },
      { name: 'NYX Professional Blush', detail: 'Same Coral Shade', price: '₹1,300', save: 'Save ₹2,000', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/blush-2.png') },
      { name: 'Charlotte Tilbury Cheek to Chic', detail: 'Rosy Glow', price: '₹2,800', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/blush-3.png') },
    ],
  },
  {
    title: 'Lip Color',
    rows: [
      { name: 'Charlotte Tilbury Pillow Talk', detail: 'Iconic Nude Pink', price: '₹3,500', status: 'in-use', highlighted: true, image: require('@assets/images/scanning/details/lip-1.png') },
      { name: 'Maybelline SuperStay', detail: 'Same Nude Shade', price: '₹700', save: 'Save ₹2,800', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/lip-2.png') },
      { name: 'MAC Matte Lipstick', detail: 'Velvet Finish', price: '₹1,600', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/lip-3.png') },
    ],
  },
  {
    title: 'Setting Spray',
    rows: [
      { name: 'Urban Decay All Nighter', detail: '24hr Long Wear', price: '₹2,600', status: 'in-use', highlighted: true, image: require('@assets/images/scanning/details/spray-1.png') },
      { name: 'NYX Matte Finish', detail: 'Same Lasting Effect', price: '₹700', save: 'Save ₹1,900', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/spray-2.png') },
      { name: 'MAC Fix+', detail: 'Hydrating Mist', price: '₹1,800', status: 'swap', highlighted: false, image: require('@assets/images/scanning/details/spray-3.png') },
    ],
  },
];

const priceLines = [
  { label: 'Base Services', value: '₹8,500', tone: 'dark' },
  { label: 'Luxury Upgrade', value: '+₹1200', tone: 'dark' },
  { label: 'Add-ons (4)', value: '+₹1400', tone: 'dark' },
  { label: 'Membership Savings', value: '−₹1,200', tone: 'green' },
  { label: 'Combo Savings', value: '−₹4,200', tone: 'green' },
  { label: 'GST (18%)', value: '₹1,782', tone: 'dark' },
] as const;

function Glyph({ source, width, height }: { source: ImageSource; width: number; height: number }) {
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

function photoParam(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export default function SkinScanDetailsScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ photo?: string | string[] }>();
  const photo = photoParam(params.photo);
  const [category, setCategory] = useState('Face');
  const [side, setSide] = useState<'before' | 'after'>('before');
  const [mode, setMode] = useState('Deep Scan');
  const [makeupFilters, setMakeupFilters] = useState<string[]>([]);
  const profile =
    category === 'Hair'
      ? {
          title: 'Hair Scan Details',
          subtitle: 'Analyze your hair in real time',
          photoTitle: 'Latest Hair Scan',
          analysisTitle: 'Hair Analysis Results',
          analysisSubtitle: '8 attribute categories detected',
          cards: hairAnalyses,
          modes: ['Hair Analysis', 'Scalp Check', 'Deep Scan'],
          concierge: '"Your customized Hair Rehab plan is ready. Tap to view recommended treatments."',
          service: 'Deep Hair Repair Treatment',
          provider: 'by Tress & Co. Salon',
          rating: '4.8',
          match: '83% match',
          price: '₹6,500',
          pros: [
            { name: 'Neha Verma', role: 'Hair Specialist', match: '92%' },
            { name: 'Rohan Das', role: 'Trichologist', match: '98%' },
          ],
          alts: [
            { image: details.vitamin, title: 'Keratin Treatment', by: 'by Hair Care Pro', rating: '4.9', price: '₹2,400', match: '94%' },
            { image: details.dermal, title: 'Scalp Therapy', by: 'by Scalp Clinic', rating: '4.7', price: '₹5,400', match: '92%' },
          ],
          extras: [
            { image: details.hydration, title: 'Hair Fall Control', by: 'by Root & Shine Clinic', rating: '5', match: '93% match', price: '₹2,800' },
            { image: details.hdBridal, title: 'Balayage & Highlights', by: 'by Colour Lab Studio', rating: '4.9', match: '97% match', price: '₹8,500' },
          ],
          selected: {
            name: 'Bridal Makeup',
            price: '₹8,500',
            match: '83% match',
            provider: 'Chris Hair Studio',
            role: 'Senior Stylist · 12 yrs exp',
            rating: '4.8',
            reviews: '(214)',
            tags: ['Studio', 'Virtual'],
            note: "This service matches your profile's preference for 'Soft Glam' looks. Aisha specializes in subtle, long-lasting wedding finishes.",
          },
        }
      : category === 'Face'
        ? {
            title: 'Face Scan Details',
            subtitle: 'Scan your face in real time',
            photoTitle: 'Latest Face Scan',
            analysisTitle: 'Face Analysis Results',
            analysisSubtitle: '11 attribute categories detected',
            cards: faceAnalyses,
            modes: ['Face Analysis', 'Spot Check', 'Deep Scan'],
            concierge: '"Your Bridal Glow look is ready. Tap to review before tomorrow."',
            service: 'Glow Facial Treatment',
            provider: 'by Radiance Skin Studio',
            rating: '4.9',
            match: '91% match',
            price: '₹6,500',
            pros: [
              { name: 'Neha Gupta', role: 'Skin Expert', match: '92%' },
              { name: 'Sristi Singh', role: 'Skin Expert', match: '95%' },
              { name: 'Raj Mehta', role: 'Facialist', match: '98%' },
            ],
            alts: [
              { image: details.vitamin, title: 'Anti-Aging Treatment', by: 'by Radiance Skin Studio', rating: '4.9', price: '₹2,800', match: '94%' },
              { image: details.dermal, title: 'Acne Cleanse Treatment', by: 'by ClearFace Studio', rating: '4.7', price: '₹4,200', match: '92%' },
            ],
            extras: [
              { image: details.hydration, title: 'Gold Radiance Facial', by: 'by LuminoSkin Clinic', rating: '5', match: '96% match', price: '₹4,500' },
              { image: details.hdBridal, title: 'Carbon Laser Peel', by: 'by ClearFace Studio', rating: '4.8', match: '94% match', price: '₹7,800' },
            ],
            selected: {
              name: 'Glow Facial Treatment',
              price: '₹6,500',
              match: '91% match',
              provider: 'Radiance Skin Studio',
              role: 'Skin Expert · 6 yrs Exp',
              rating: '4.9',
              reviews: '(186)',
              tags: ['Face', 'Studio', 'Virtual'],
              note: "This service matches your face scan results for 'Skin Hydration'. Radiance Skin Studio specialises in deep cleansing and brightening treatments.",
            },
          }
        : {
            title: 'Skin Scan Details',
            subtitle: 'Scan instantly in real time',
            photoTitle: 'Latest Face Scan',
            analysisTitle: 'Analysis Results',
            analysisSubtitle: '6 high-confidence matches found',
            cards: analyses,
            modes: ['Skin Analysis', 'Spot Check', 'Deep Scan'],
            concierge: '"Your Bridal Glow look is ready. Tap to review before tomorrow."',
            service: 'Soft Glam Bridal Look',
            provider: 'by Aisha Bridal Studio',
            rating: '4.8',
            match: '83% match',
            price: '₹8,500',
            pros: [
              { name: 'Priya Sharma', role: 'Aesthetician', match: '92%' },
              { name: 'Anil Kapoor', role: 'Skin Expert', match: '98%' },
            ],
            alts: [
              { image: details.vitamin, title: 'Vitamin C Peel', by: 'by Glow Skin Clinic', rating: '4.9', price: '₹2,400', match: '94%' },
              { image: details.dermal, title: 'Dermal Filler', by: 'by Skin Care Pro', rating: '4.7', price: '₹5,800', match: '92%' },
            ],
            extras: [
              { image: details.hydration, title: 'Deep Hydration Facial', by: 'by Glow Skin Clinic', rating: '5', match: '93% match', price: '₹3,200' },
              { image: details.hdBridal, title: 'HD Bridal Makeup', by: 'by Unails Parampara', rating: '4.9', match: '97% match', price: '₹9,200' },
            ],
            selected: {
              name: 'Bridal Makeup',
              price: '₹8,500',
              match: '83% match',
              provider: 'Aisha Bridal Studio',
              role: 'Skin Expert · 6 yrs Exp',
              rating: '4.9',
              reviews: '(186)',
              tags: ['Studio'],
              note: "This service matches your profile's preference for 'Soft Glam' looks. Aisha specializes in subtle, long-lasting wedding finishes.",
            },
          };
  const [productMode, setProductMode] = useState<'inventory' | 'self' | 'hybrid'>('self');
  const [priceOpen, setPriceOpen] = useState(true);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Navbar
          title={profile.title}
          subtitle={profile.subtitle}
          titleColor="#2C3E50"
          titleStyle={styles.navTitle}
          subtitleStyle={styles.navSubtitle}
          onBackPress={() => router.back()}
          safeAreaTop
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {categories.map((item) => {
            const selected = item === category;
            const chip = (
              <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{item}</Text>
            );
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                onPress={() => {
                  setCategory(item);
                  setMode('Deep Scan');
                }}
              >
                {selected ? (
                  <LinearGradient
                    colors={['#6D3BFF', '#8A4FFF']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={[styles.chip, styles.chipSelected]}
                  >
                    {chip}
                  </LinearGradient>
                ) : (
                  <View style={styles.chip}>{chip}</View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 28 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.photoCard}>
          <View style={styles.photoFrame}>
            <Image
              source={photo ? { uri: photo } : details.face}
              style={styles.photo}
              contentFit="cover"
              accessibilityLabel="Latest face scan"
            />
            <View style={styles.photoCopy}>
              <Text style={styles.photoTitle}>{profile.photoTitle}</Text>
              <Text style={styles.photoMeta}>Scanned 2 hours ago • Quality: Excellent</Text>
            </View>
          </View>
          <View style={styles.photoActions}>
            <View style={styles.sideTrack}>
              {(['before', 'after'] as const).map((item) => (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  onPress={() => setSide(item)}
                  style={[styles.sideButton, item === 'before' && side === 'before' && styles.sideBefore, item === 'after' && side === 'after' && styles.sideAfter]}
                >
                  <Text style={styles.sideLabel}>{item === 'before' ? 'Before' : 'After'}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable accessibilityRole="button" style={({ pressed }) => [styles.compare, pressed && styles.pressed]}>
              <Glyph source={details.compare} width={15.1} height={15.1} />
              <Text style={styles.compareLabel}>Compare</Text>
            </Pressable>
          </View>
          <Image source={details.divider} style={styles.divider} contentFit="fill" />
          <View style={styles.filters}>
            {filters.map((item) => {
              const selected = makeupFilters.includes(item);
              const label = <Text style={[styles.filterLabel, selected && styles.filterLabelSelected]}>{item}</Text>;
              return (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() =>
                    setMakeupFilters((current) =>
                      current.includes(item) ? current.filter((name) => name !== item) : [...current, item],
                    )
                  }
                >
                  {selected ? (
                    <LinearGradient colors={['#6D3BFF', '#8A4FFF']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={[styles.filter, styles.filterSelected]}>
                      {label}
                    </LinearGradient>
                  ) : (
                    <View style={styles.filter}>{label}</View>
                  )}
                </Pressable>
              );
            })}
          </View>
          <View style={styles.scanActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Rescan"
              onPress={() => router.back()}
              style={({ pressed }) => [styles.rescan, pressed && styles.pressed]}
            >
              <Glyph source={details.camera} width={15.1} height={15.1} />
              <Text style={styles.rescanLabel}>Rescan</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={({ pressed }) => [styles.history, pressed && styles.pressed]}>
              <Glyph source={details.undo} width={15.1} height={15.1} />
              <Text style={styles.historyLabel}>History</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{profile.analysisTitle}</Text>
          <Text style={styles.sectionSubtitle}>{profile.analysisSubtitle}</Text>
          <View style={styles.analysisGrid}>
            {profile.cards.map((item) => (
              <View key={item.label} style={[styles.analysisCard, item.wide && styles.analysisWide]}>
                {item.color ? (
                  <View style={[styles.bolt, { backgroundColor: item.color }]}>
                    <Glyph source={item.icon ?? details.bolt} width={16} height={16} />
                  </View>
                ) : (
                  <LinearGradient colors={item.colors ?? ['#7C3AED', '#0099FF']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.bolt}>
                    <Glyph source={details.bolt} width={12.4961} height={13.6631} />
                  </LinearGradient>
                )}
                <View style={styles.analysisCopy}>
                  <Text style={styles.analysisLabel}>{item.label}</Text>
                  <Text style={styles.analysisValue}>{item.value}</Text>
                  <View style={styles.confidenceRow}>
                    <Text style={styles.confidenceLabel}>Confidence</Text>
                    <Text style={[styles.confidenceValue, category === 'Hair' && { color: '#10B981' }]}>{item.confidence}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {category === 'Face' ? (
          <View style={styles.detailList}>
            {faceDetails.map((section) => (
              <View key={section.title} style={styles.detailCard}>
                <Text style={styles.detailTitle}>{section.title}</Text>
                <View style={styles.detailPrimary}>
                  <View style={[styles.bolt, { backgroundColor: 'color' in section ? section.color : '#7C3AED' }]}>
                    <Glyph source={'icon' in section ? section.icon : details.mark} width={16} height={16} />
                  </View>
                  <Text style={styles.analysisLabel}>{section.label}</Text>
                  <Text style={styles.analysisValue}>{section.value}</Text>
                  <Text style={styles.confidenceLabel}>
                    Confidence <Text style={styles.confidenceValue}>{section.confidence}</Text>
                  </Text>
                </View>
                <View style={styles.filters}>
                  {section.chips.map((chip) => (
                    <View key={chip} style={'alert' in section && section.alert ? styles.filterAlert : styles.filter}>
                      {'alert' in section && section.alert ? <Glyph source={details.alertTriangle} width={14} height={14} /> : null}
                      <Text style={[styles.filterLabel, 'alert' in section && section.alert && styles.filterAlertLabel]}>{chip}</Text>
                    </View>
                  ))}
                </View>
                {'facts' in section
                  ? section.facts.map(([label, value]) => (
                      <Text key={label} style={styles.detailFact}>
                        {label} <Text style={styles.detailFactValue}>{value}</Text>
                      </Text>
                    ))
                  : null}
                {'note' in section ? <Text style={styles.detailNote}>{section.note}</Text> : null}
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.modeBlock}>
          <View style={styles.modeHeading}>
            <Text style={styles.modeHeadingLabel}>Scan mode</Text>
            <View style={styles.proTag}>
              <Text style={styles.proTagLabel}>PRO</Text>
            </View>
          </View>
          <View style={styles.modeTrack}>
            {profile.modes.map((item) => {
              const selected = item === mode;
              const label = <Text style={[styles.modeLabel, selected && styles.modeLabelSelected]}>{item}</Text>;
              return (
                <Pressable key={item} accessibilityRole="button" onPress={() => setMode(item)} style={styles.modePress}>
                  {selected ? (
                    <LinearGradient
                      colors={['#9810FA', '#E60076']}
                      start={{ x: 0, y: 0.5 }}
                      end={{ x: 1, y: 0.5 }}
                      style={[styles.mode, styles.modeSelected]}
                    >
                      {label}
                    </LinearGradient>
                  ) : (
                    <View style={styles.mode}>{label}</View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        <Pressable accessibilityRole="button" style={({ pressed }) => [styles.concierge, pressed && styles.pressed]}>
          <View style={styles.conciergeTile}>
            <LinearGradient colors={['#6D3BFF', '#B38CFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.conciergeIcon}>
              <Glyph source={details.concierge} width={17.0036} height={17.0036} />
            </LinearGradient>
          </View>
          <View style={styles.conciergeCopy}>
            <Text style={styles.conciergeTitle}>AI Concierge</Text>
            <Text style={styles.conciergeBody}>
              {profile.concierge}
            </Text>
          </View>
          <Glyph source={details.chevron} width={16} height={16} />
        </Pressable>

        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Recommended Services</Text>
            <Pressable accessibilityRole="button">
              <Text style={styles.explore}>Explore</Text>
            </Pressable>
          </View>
          <View style={styles.serviceGroup}>
            <View style={styles.featured}>
              <Image source={details.softGlam} style={styles.featuredPhoto} contentFit="cover" />
              <View style={styles.featuredCopy}>
                <Text style={styles.featuredTitle}>{profile.service}</Text>
                <Text style={styles.featuredBy}>{profile.provider}</Text>
                <View style={styles.featuredMeta}>
                  <View style={styles.rating}>
                    <Glyph source={details.star} width={11.346} height={11.346} />
                    <Text style={styles.ratingValue}>{profile.rating}</Text>
                  </View>
                  <View style={styles.match}>
                    <Text style={styles.matchLabel}>{profile.match}</Text>
                  </View>
                  <Text style={styles.featuredPrice}>{profile.price}</Text>
                </View>
                <View style={styles.featuredCheck}>
                  <Glyph source={details.checkFill} width={19.4502} height={19.4502} />
                </View>
              </View>
            </View>
            <View style={styles.altHeader}>
              <Text style={styles.altTitle}>Alternative Professionals</Text>
              <Text style={styles.swapAll}>Swap All</Text>
            </View>
            <View style={styles.proRow}>
              {profile.pros.map((pro, index) => (
                <ProCard
                  key={pro.name}
                  name={pro.name}
                  role={pro.role}
                  match={pro.match}
                  image={index === 0 ? details.priya : details.anil}
                />
              ))}
            </View>
            <View style={styles.altHeader}>
              <Text style={styles.altTitle}>Alternative Services</Text>
              <Text style={styles.swapAll}>Swap All</Text>
            </View>
            <View style={styles.altServiceRow}>
              {profile.alts.map((item) => (
                <AltService key={item.title} image={item.image} title={item.title} by={item.by} rating={item.rating} price={item.price} match={item.match} />
              ))}
            </View>
          </View>
          {profile.extras.map((item) => (
            <ServiceCard key={item.title} image={item.image} title={item.title} by={item.by} rating={item.rating} match={item.match} price={item.price} />
          ))}
        </View>

        <View style={styles.selectedWrap}>
          <View style={styles.sectionRow}>
            <View style={styles.selectedHeading}>
              <View style={styles.accent} />
              <Text style={styles.sectionTitleDark}>Selected Service</Text>
            </View>
            <Pressable accessibilityRole="button" style={styles.change}>
              <Text style={styles.changeLabel}>Change</Text>
            </Pressable>
          </View>
          <View style={styles.selectedCard}>
            <View style={styles.selectedPhotoWrap}>
              <Image source={details.bridal} style={styles.selectedPhoto} contentFit="cover" />
              <View style={styles.selectedMatch}>
                <Text style={styles.selectedMatchLabel}>{profile.selected.match}</Text>
              </View>
            </View>
            <View style={styles.selectedBody}>
              <View style={styles.selectedTitleRow}>
                <Text style={styles.selectedName}>{profile.selected.name}</Text>
                <LinearGradient colors={['#8B5CF6', '#4C1D95']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.pricePill}>
                  <Text style={styles.pricePillLabel}>{profile.selected.price}</Text>
                  <Image source={details.priceLine} style={styles.priceDivider} contentFit="fill" />
                  <Glyph source={details.calendar} width={18} height={18} />
                </LinearGradient>
              </View>
              <View style={styles.provider}>
                <View style={styles.providerTop}>
                  <Image source={details.aisha} style={styles.providerPhoto} contentFit="cover" />
                  <View style={styles.providerCopy}>
                    <View style={styles.providerNameRow}>
                      <Text style={styles.providerName}>{profile.selected.provider}</Text>
                      <Glyph source={details.verified} width={11.4684} height={11.4684} />
                      <View style={styles.flex} />
                      <Glyph source={details.external} width={17.0378} height={17.0378} />
                    </View>
                    <Text style={styles.providerRole}>{profile.selected.role}</Text>
                    <View style={styles.providerMeta}>
                      <Glyph source={details.starGold} width={9.0726} height={9.0726} />
                      <Text style={styles.providerRating}>{profile.selected.rating}</Text>
                      <Text style={styles.providerMuted}>{profile.selected.reviews}</Text>
                      <Glyph source={details.walk} width={4.875} height={8.0625} />
                      <Text style={styles.providerMuted}>2.1 km</Text>
                      <Glyph source={details.clock} width={9.06962} height={9.06962} />
                      <Text style={styles.providerMuted}>1.5 hrs</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.tagRow}>
                  {profile.selected.tags.map((tag) => (
                    <View key={tag} style={styles.studioTag}>
                      <Text style={styles.studioLabel}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>
          {'note' in profile.selected ? (
            <View style={styles.note}>
              <Glyph source={details.quote} width={7.5848} height={20.9971} />
              <Text style={styles.noteBody}>{profile.selected.note}</Text>
            </View>
          ) : null}
        </View>

        <LinearGradient colors={['#ED3ABA', '#4C1D95']} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.shop}>
          <View style={styles.shopCopy}>
            <Text style={styles.shopTitle}>Start Your Body Care Routine</Text>
            <Text style={styles.shopBody}>Personalized products selected to give you visible results in 30 days.</Text>
          </View>
          <Pressable accessibilityRole="button" style={styles.shopButton}>
            <Text style={styles.shopButtonLabel}>Shop Now</Text>
          </Pressable>
          <Image source={details.blob} style={styles.blob} contentFit="fill" />
        </LinearGradient>

        <View style={styles.section}>
          <Text style={styles.sectionTitleDark}>Product Selection Mode</Text>
          <View style={styles.modeChoices}>
            <ModeChoice
              label="Professional Inventory"
              icon={<Glyph source={details.inventory} width={26.9986} height={27.9933} />}
              selected={productMode === 'inventory'}
              onPress={() => setProductMode('inventory')}
            />
            <ModeChoice
              label="Self Products"
              caption="Active Choice"
              captionColor="#10B981"
              icon={<Glyph source={details.bag} width={20.9971} height={26.9986} />}
              selected={productMode === 'self'}
              onPress={() => setProductMode('self')}
            />
            <ModeChoice
              label="Hybrid"
              caption="Best of Both"
              icon={<Glyph source={details.hybrid} width={20.9971} height={26.9986} />}
              selected={productMode === 'hybrid'}
              onPress={() => setProductMode('hybrid')}
            />
          </View>
          <Text style={styles.modeNote}>
            {"You can compare the final look and cost using your own products vs. the pro's recommended kit."}
          </Text>
        </View>

        <View style={styles.productList}>
          {products.map((group) => (
            <View key={group.title} style={styles.productCard}>
              <Text style={styles.productTitle}>{group.title}</Text>
              {group.badge ? (
                <View style={styles.productBadge}>
                  <Text style={styles.productBadgeLabel}>{group.badge}</Text>
                </View>
              ) : null}
              <View style={styles.tiers}>
                {['Luxury', 'Budget', 'Premium', 'Mix'].map((tier, index) => (
                  <View key={tier} style={[styles.tier, index === 0 && styles.tierSelected]}>
                    <Text style={[styles.tierLabel, index === 0 && styles.tierLabelSelected]}>{tier}</Text>
                  </View>
                ))}
              </View>
              {group.rows.map((row) => (
                <View key={row.name} style={[styles.productRow, row.highlighted && styles.productRowActive]}>
                  <Image source={row.image} style={styles.productThumb} contentFit="cover" />
                  <View style={styles.productMeta}>
                    <Text style={styles.productName}>{row.name}</Text>
                    <Text style={styles.productDetail}>{row.detail}</Text>
                  </View>
                  <View style={styles.productRight}>
                    <Text style={styles.productPrice}>{row.price}</Text>
                    {row.save ? <Text style={styles.productSave}>{row.save}</Text> : null}
                    <View
                      style={[
                        styles.statusPill,
                        row.status === 'selected' && styles.statusSelected,
                        row.status === 'revert' && styles.statusRevert,
                        row.status === 'swap' && styles.statusSwap,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusLabel,
                          row.status === 'selected' && styles.statusLabelSelected,
                          row.status === 'swap' && styles.statusLabelSwap,
                          row.status === 'revert' && styles.statusLabelRevert,
                        ]}
                      >
                        {row.status === 'in-use' ? 'In Use' : row.status === 'selected' ? 'Selected' : row.status === 'revert' ? 'Revert' : 'SWAP'}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.priceCard}>
          <Pressable accessibilityRole="button" onPress={() => setPriceOpen((open) => !open)} style={styles.priceHeader}>
            <Text style={styles.priceTitle}>Price Breakdown</Text>
            <View style={styles.priceTotalRow}>
              <Text style={styles.priceTotal}>₹11,682</Text>
              <View style={priceOpen ? undefined : styles.chevronClosed}>
                <Glyph source={details.chevronUp} width={13.9925} height={13.9925} />
              </View>
            </View>
          </Pressable>
          {priceOpen ? (
            <View style={styles.priceBody}>
              {priceLines.map((line) => (
                <View key={line.label} style={styles.priceLine}>
                  <Text style={styles.priceLineLabel}>{line.label}</Text>
                  <Text style={[styles.priceLineValue, line.tone === 'green' && styles.priceGreen]}>{line.value}</Text>
                </View>
              ))}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>₹11,682</Text>
              </View>
              <View style={styles.checkout}>
                <Pressable accessibilityRole="button" style={({ pressed }) => [styles.book, pressed && styles.pressed]}>
                  <Glyph source={details.book} width={13.9458} height={13.9458} />
                  <Text style={styles.bookLabel}>Book</Text>
                </Pressable>
                <Pressable accessibilityRole="button" style={({ pressed }) => [styles.cart, pressed && styles.pressed]}>
                  <Glyph source={details.cart} width={15} height={15} />
                  <Text style={styles.cartLabel}>Add to cart</Text>
                </Pressable>
              </View>
              <View style={styles.savedRow}>
                <Glyph source={details.saved} width={11.9948} height={11.9948} />
                <Text style={styles.savedLabel}>You saved ₹5,400 with this combo</Text>
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

function ProCard({ name, role, match, image }: { name: string; role: string; match: string; image: ImageSource }) {
  return (
    <View style={styles.proCard}>
      <View style={styles.proPhotoWrap}>
        <Image source={image} style={styles.proPhoto} contentFit="cover" />
        <View style={styles.swapBadge}>
          <Text style={styles.swapBadgeLabel}>SWAP</Text>
        </View>
      </View>
      <View style={styles.proMatch}>
        <Glyph source={details.sparkles} width={3.74852} height={3.74852} />
        <Text style={styles.proMatchLabel}>{match}</Text>
      </View>
      <Text style={styles.proName}>{name}</Text>
      <Text style={styles.proRole}>{role}</Text>
    </View>
  );
}

function AltService({
  image,
  title,
  by,
  rating,
  price,
  match,
}: {
  image: ImageSource;
  title: string;
  by: string;
  rating: string;
  price: string;
  match: string;
}) {
  return (
    <View style={styles.altService}>
      <View>
        <Image source={image} style={styles.altPhoto} contentFit="cover" />
        <View style={styles.altMatch}>
          <Glyph source={details.sparkles} width={3.74852} height={3.74852} />
          <Text style={styles.proMatchLabel}>{match}</Text>
        </View>
      </View>
      <View style={styles.altTitleRow}>
        <Text style={styles.altServiceTitle} numberOfLines={1}>{title}</Text>
        <View style={styles.swapBadge}>
          <Text style={styles.swapBadgeLabel}>SWAP</Text>
        </View>
      </View>
      <Text style={styles.altBy}>{by}</Text>
      <View style={styles.altFooter}>
        <View style={styles.rating}>
          <Glyph source={details.star} width={11.346} height={11.346} />
          <Text style={styles.altRating}>{rating}</Text>
        </View>
        <Text style={styles.altPrice}>{price}</Text>
      </View>
    </View>
  );
}

function ServiceCard({
  image,
  title,
  by,
  rating,
  match,
  price,
}: {
  image: ImageSource;
  title: string;
  by: string;
  rating: string;
  match: string;
  price: string;
}) {
  return (
    <View style={styles.serviceCard}>
      <Image source={image} style={styles.servicePhoto} contentFit="cover" />
      <View style={styles.serviceCopy}>
        <Text style={styles.serviceTitle}>{title}</Text>
        <Text style={styles.featuredBy}>{by}</Text>
        <View style={styles.featuredMeta}>
          <View style={styles.rating}>
            <Glyph source={details.star} width={11.346} height={11.346} />
            <Text style={styles.ratingValue}>{rating}</Text>
          </View>
          <View style={styles.match}>
            <Text style={styles.matchLabel}>{match}</Text>
          </View>
          <Text style={styles.featuredPrice}>{price}</Text>
        </View>
        <View style={styles.featuredCheck}>
          <Glyph source={details.checkLine} width={21.5991} height={21.5991} />
        </View>
      </View>
    </View>
  );
}

function ModeChoice({
  label,
  caption,
  captionColor = '#45556C',
  icon,
  selected,
  onPress,
}: {
  label: string;
  caption?: string;
  captionColor?: string;
  icon: ReactNode;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.modeChoice, selected && styles.modeChoiceSelected]}>
      {icon}
      <Text style={[styles.modeChoiceLabel, selected && styles.modeChoiceLabelSelected]}>{label}</Text>
      {caption ? <Text style={[styles.modeChoiceCaption, { color: selected ? captionColor : '#45556C' }]}>{caption}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F4FC' },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0.531,
    borderBottomColor: 'rgba(188,201,199,0.3)',
  },
  navTitle: { fontSize: 16, lineHeight: 20, letterSpacing: -0.91, fontWeight: '500' },
  navSubtitle: { fontSize: 10, lineHeight: 15, letterSpacing: 0.12 },
  chips: { paddingHorizontal: 16, paddingVertical: 8, gap: 8 },
  chip: {
    height: 29,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: 'rgba(124,58,237,0.09)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: 'transparent',
    shadowColor: '#4A1A6B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 3,
    elevation: 3,
  },
  chipLabel: { color: '#7C3AED', fontSize: 11.5, lineHeight: 17, fontWeight: '600' },
  chipLabelSelected: { color: '#FFFFFF' },
  scroll: { paddingTop: 24, gap: 24 },
  pressed: { opacity: 0.75 },
  flex: { flex: 1 },
  photoCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    gap: 12,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  photoFrame: { width: '100%', height: 289, borderRadius: 16, overflow: 'hidden' },
  photo: { width: '100%', height: '100%' },
  photoCopy: { position: 'absolute', left: 16, top: 16, right: 16 },
  photoTitle: { color: '#FFFFFF', fontSize: 10.3, fontWeight: '600' },
  photoMeta: { marginTop: 2, color: 'rgba(255,255,255,0.8)', fontSize: 8 },
  photoActions: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sideTrack: {
    width: 173,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  sideButton: { width: 70, paddingVertical: 10, borderRadius: 10, alignItems: 'center', backgroundColor: 'rgba(98,116,142,0.3)' },
  sideBefore: { backgroundColor: '#8247FF', borderWidth: 0.839, borderColor: '#E5E7EB' },
  sideAfter: { backgroundColor: '#8247FF' },
  sideLabel: { color: '#FFFFFF', fontSize: 11.7, fontWeight: '600' },
  compare: {
    width: 117,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 0.839,
    borderColor: 'rgba(124,58,237,0.1)',
    backgroundColor: '#FFFFFF',
  },
  compareLabel: { color: '#7C3AED', fontSize: 11.7, fontWeight: '600' },
  divider: { width: 310, height: 1 },
  filters: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16 },
  filter: { height: 28.5, paddingHorizontal: 12, borderRadius: 999, backgroundColor: 'rgba(98,116,142,0.1)', alignItems: 'center', justifyContent: 'center' },
  filterSelected: { backgroundColor: 'transparent' },
  filterLabel: { color: '#62748E', fontSize: 11, fontWeight: '600' },
  filterLabelSelected: { color: '#FFFFFF' },
  filterAlert: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FFFBEB', borderWidth: 1, borderColor: 'rgba(217,119,6,0.2)', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  filterAlertLabel: { color: '#D97706' },
  detailList: { paddingHorizontal: 16, gap: 12 },
  detailCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0F0F0', borderRadius: 12, padding: 12, gap: 10 },
  detailTitle: { color: '#1F2937', fontSize: 13, lineHeight: 20, fontWeight: '700' },
  detailPrimary: { borderWidth: 1, borderColor: '#F0F0F0', borderRadius: 12, padding: 12, gap: 2 },
  detailFact: { color: '#9CA3AF', fontSize: 10 },
  detailFactValue: { color: '#1F2937', fontWeight: '600' },
  detailNote: { color: '#9CA3AF', fontSize: 10, lineHeight: 15, letterSpacing: 0.12 },
  scanActions: {
    width: '100%',
    marginHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 17,
    paddingHorizontal: 17,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(98,116,142,0.03)',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  rescan: { width: 90, height: 36, borderRadius: 10, backgroundColor: '#8247FF', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  rescanLabel: { color: '#FFFFFF', fontSize: 11.7, fontWeight: '600' },
  history: { width: 90, height: 36, borderRadius: 10, borderWidth: 0.839, borderColor: '#E5E7EB', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  historyLabel: { color: '#374151', fontSize: 11.7, fontWeight: '600' },
  section: { paddingHorizontal: 16, gap: 8 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: '#1F2937', fontSize: 16, lineHeight: 27, fontWeight: '700', letterSpacing: -0.44 },
  sectionTitleDark: { color: '#171D1C', fontSize: 16, lineHeight: 27, fontWeight: '700', letterSpacing: -0.44 },
  sectionSubtitle: { color: '#9CA3AF', fontSize: 13, lineHeight: 20 },
  analysisGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  analysisCard: {
    width: '48.5%',
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 0.531,
    borderColor: '#F0F0F0',
    padding: 12.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  analysisWide: { width: '100%' },
  bolt: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  analysisCopy: { flex: 1 },
  analysisLabel: { color: '#9CA3AF', fontSize: 9, fontWeight: '600', letterSpacing: 0.39, textTransform: 'uppercase' },
  analysisValue: { marginTop: 2, color: '#1F2937', fontSize: 13, lineHeight: 20, fontWeight: '700' },
  confidenceRow: { marginTop: 2, flexDirection: 'row', justifyContent: 'space-between' },
  confidenceLabel: { color: '#9CA3AF', fontSize: 10 },
  confidenceValue: { color: '#22C55E', fontSize: 10, fontWeight: '600' },
  modeBlock: { paddingHorizontal: 16, gap: 10 },
  modeHeading: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  modeHeadingLabel: { color: '#9278C9', fontSize: 14, fontWeight: '700', letterSpacing: 0.94, textTransform: 'uppercase' },
  proTag: { backgroundColor: '#D97706', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  proTagLabel: { color: '#FFFFFF', fontSize: 8, fontWeight: '800' },
  modeTrack: {
    flexDirection: 'row',
    gap: 8,
    padding: 6.5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderWidth: 0.531,
    borderColor: '#EDE8FA',
  },
  modePress: { flex: 1 },
  mode: { height: 38, borderRadius: 999, borderWidth: 0.531, borderColor: '#EDE8FA', alignItems: 'center', justifyContent: 'center' },
  modeSelected: {
    borderWidth: 0,
    shadowColor: '#E8728A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 5.5,
    elevation: 3,
  },
  modeLabel: { color: '#6B5E6A', fontSize: 12, fontWeight: '600', textAlign: 'center' },
  modeLabelSelected: { color: '#FFFFFF' },
  concierge: {
    marginHorizontal: 10,
    minHeight: 105,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(109,59,255,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    shadowColor: '#6D3BFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  conciergeTile: {
    width: 56,
    height: 56,
    borderRadius: 3,
    backgroundColor: 'rgba(109,59,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(109,59,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  conciergeIcon: { width: 36, height: 36, borderRadius: 3, alignItems: 'center', justifyContent: 'center' },
  conciergeCopy: { flex: 1, gap: 2 },
  conciergeTitle: { color: '#6D3BFF', fontSize: 11, lineHeight: 14, fontWeight: '500' },
  conciergeBody: { color: '#1A1025', fontSize: 13, lineHeight: 17, fontWeight: '500' },
  explore: { color: '#7C3AED', fontSize: 13, fontWeight: '600' },
  serviceGroup: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  featured: {
    borderWidth: 1.6,
    borderColor: '#10B981',
    borderRadius: 13,
    padding: 11,
    flexDirection: 'row',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  featuredPhoto: { width: 65, height: 65, borderRadius: 11 },
  featuredCopy: { flex: 1, gap: 2 },
  featuredTitle: { color: '#1F2937', fontSize: 14, fontWeight: '700', paddingRight: 24 },
  featuredBy: { color: '#6B7280', fontSize: 12 },
  featuredMeta: { marginTop: 6, flexDirection: 'row', alignItems: 'center', gap: 8 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingValue: { color: '#111827', fontSize: 12, fontWeight: '600' },
  match: { backgroundColor: '#7C3AED', borderRadius: 999, paddingHorizontal: 6, paddingVertical: 2 },
  matchLabel: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  featuredPrice: { marginLeft: 'auto', color: '#62748E', fontSize: 14, fontWeight: '700' },
  featuredCheck: { position: 'absolute', top: 0, right: 0 },
  altHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  altTitle: { color: '#64748B', fontSize: 12, fontWeight: '500', textTransform: 'capitalize' },
  swapAll: { color: '#22C55E', fontSize: 12, fontWeight: '600' },
  proRow: { flexDirection: 'row', gap: 8 },
  proCard: { flex: 1, borderWidth: 0.5, borderColor: 'rgba(0,0,0,0.08)', borderRadius: 8, alignItems: 'center', paddingVertical: 8, gap: 4 },
  proPhotoWrap: { alignItems: 'center' },
  proPhoto: { width: 48, height: 48, borderRadius: 24 },
  swapBadge: { marginTop: -8, backgroundColor: '#22C55E', borderRadius: 999, paddingHorizontal: 6, paddingVertical: 2 },
  swapBadgeLabel: { color: '#FFFFFF', fontSize: 8, fontWeight: '700' },
  proMatch: { position: 'absolute', top: 6, right: 8, backgroundColor: '#7C3AED', borderRadius: 4, paddingHorizontal: 4, paddingVertical: 1, flexDirection: 'row', alignItems: 'center', gap: 2 },
  proMatchLabel: { color: '#FFFFFF', fontSize: 8, fontWeight: '700' },
  proName: { color: '#111827', fontSize: 12, fontWeight: '600' },
  proRole: { color: '#6B7280', fontSize: 11 },
  altServiceRow: { flexDirection: 'row', gap: 8 },
  altService: { flex: 1, backgroundColor: '#FFFFFF', borderWidth: 0.5, borderColor: '#E5E7EB', borderRadius: 9, padding: 6, gap: 4 },
  altPhoto: { width: '100%', height: 72, borderRadius: 6 },
  altMatch: { position: 'absolute', top: 6, left: 6, backgroundColor: '#7C3AED', borderRadius: 4, paddingHorizontal: 4, paddingVertical: 1, flexDirection: 'row', alignItems: 'center', gap: 2 },
  altTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  altServiceTitle: { flex: 1, color: '#111827', fontSize: 12, fontWeight: '700' },
  altBy: { color: '#6B7280', fontSize: 11 },
  altFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  altRating: { color: '#111827', fontSize: 11, fontWeight: '600' },
  altPrice: { color: '#22C55E', fontSize: 12, fontWeight: '700' },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#E5E7EB',
    padding: 11,
    flexDirection: 'row',
    gap: 11,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  servicePhoto: { width: 72, height: 72, borderRadius: 13 },
  serviceCopy: { flex: 1 },
  serviceTitle: { color: '#1F2937', fontSize: 14, fontWeight: '700', paddingRight: 24 },
  selectedWrap: { backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 10, gap: 12 },
  selectedHeading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  accent: { width: 4, height: 28, borderRadius: 6, backgroundColor: '#7C3AED' },
  change: { height: 24, paddingHorizontal: 10, borderRadius: 10, backgroundColor: 'rgba(124,58,237,0.06)', borderWidth: 0.5, borderColor: 'rgba(124,58,237,0.11)', justifyContent: 'center' },
  changeLabel: { color: '#7C3AED', fontSize: 10, fontWeight: '600' },
  selectedCard: { borderRadius: 16, borderWidth: 0.531, borderColor: '#E5E7EB', overflow: 'hidden', backgroundColor: '#FFFFFF', shadowColor: '#000000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.07, shadowRadius: 14, elevation: 3 },
  selectedPhotoWrap: { height: 200, backgroundColor: '#E9EFED' },
  selectedPhoto: { width: '100%', height: '100%' },
  selectedMatch: { position: 'absolute', top: 8, right: 8, backgroundColor: '#7C3AED', borderRadius: 999, paddingHorizontal: 9, paddingVertical: 2 },
  selectedMatchLabel: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  selectedBody: { padding: 16, gap: 12 },
  selectedTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  selectedName: { color: '#111827', fontSize: 16, fontWeight: '700' },
  pricePill: { height: 34, borderRadius: 61, paddingLeft: 12, paddingRight: 4, flexDirection: 'row', alignItems: 'center', gap: 8 },
  pricePillLabel: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  priceDivider: { width: 20, height: 1, transform: [{ rotate: '90deg' }] },
  provider: { backgroundColor: 'rgba(98,116,142,0.08)', borderRadius: 15, padding: 10, gap: 8 },
  providerTop: { flexDirection: 'row', gap: 11, paddingBottom: 8, borderBottomWidth: 0.5, borderBottomColor: 'rgba(0,0,0,0.09)' },
  providerPhoto: { width: 30.6, height: 30.6, borderRadius: 15 },
  providerCopy: { flex: 1, gap: 3 },
  providerNameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  providerName: { color: '#111827', fontSize: 12.4, fontWeight: '700' },
  providerRole: { color: '#9B8EC0', fontSize: 9.2, fontWeight: '500' },
  providerMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  providerRating: { color: '#111827', fontSize: 8, fontWeight: '700' },
  providerMuted: { color: '#62748E', fontSize: 8, fontWeight: '500' },
  tagRow: { flexDirection: 'row', gap: 6 },
  studioTag: { backgroundColor: 'rgba(59,130,246,0.08)', borderRadius: 999, paddingHorizontal: 7, paddingVertical: 2 },
  studioLabel: { color: '#3B82F6', fontSize: 8.2, fontWeight: '500' },
  note: { flexDirection: 'row', gap: 10, padding: 14.5, borderRadius: 9, backgroundColor: 'rgba(124,58,237,0.06)', borderWidth: 0.531, borderColor: 'rgba(124,58,237,0.2)' },
  noteBody: { flex: 1, color: 'rgba(107,31,168,0.84)', fontSize: 11, lineHeight: 21, fontWeight: '500' },
  shop: { marginHorizontal: 18, borderRadius: 16, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, overflow: 'hidden' },
  shopCopy: { flex: 1, gap: 4 },
  shopTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  shopBody: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  shopButton: { backgroundColor: '#FFFFFF', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  shopButtonLabel: { color: '#7C3AED', fontSize: 13, fontWeight: '700' },
  blob: { position: 'absolute', width: 60, height: 60, right: -10, bottom: -10 },
  modeChoices: { flexDirection: 'row', gap: 8, marginTop: 8 },
  modeChoice: { flex: 1, minHeight: 135, borderRadius: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, gap: 8 },
  modeChoiceSelected: { backgroundColor: 'rgba(124,58,237,0.04)', borderWidth: 1.59, borderColor: '#7C3AED' },
  modeChoiceLabel: { color: '#45556C', fontSize: 14, lineHeight: 21, fontWeight: '500', textAlign: 'center' },
  modeChoiceLabelSelected: { color: '#7C3AED', fontWeight: '600' },
  modeChoiceCaption: { fontSize: 12, fontWeight: '500', textAlign: 'center' },
  modeNote: { marginTop: 12, color: '#6A7282', fontSize: 10, lineHeight: 16, fontStyle: 'italic' },
  productList: { paddingHorizontal: 16, gap: 16 },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(188,201,199,0.3)',
    padding: 16,
    gap: 12,
    shadowColor: '#006A63',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 2,
  },
  productTitle: { color: '#171D1C', fontSize: 14, lineHeight: 27, fontWeight: '700', letterSpacing: -0.44 },
  productBadge: { alignSelf: 'flex-start', backgroundColor: '#F3E8FF', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  productBadgeLabel: { color: '#7C3AED', fontSize: 10, fontWeight: '700' },
  tiers: { flexDirection: 'row', gap: 8 },
  tier: { borderRadius: 999, borderWidth: 1, borderColor: 'rgba(124,58,237,0.27)', paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#FFFFFF' },
  tierSelected: { backgroundColor: '#7C3AED', borderColor: '#7C3AED' },
  tierLabel: { color: '#64748B', fontSize: 12, fontWeight: '600' },
  tierLabelSelected: { color: '#FFFFFF', fontWeight: '700' },
  productRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(188,201,199,0.3)', backgroundColor: '#FFFFFF' },
  productRowActive: { backgroundColor: 'rgba(139,92,246,0.1)', borderColor: 'transparent' },
  productThumb: { width: 48, height: 48, borderRadius: 10 },
  productMeta: { flex: 1, gap: 4 },
  productName: { color: '#171D1C', fontSize: 14, lineHeight: 21, fontWeight: '600' },
  productDetail: { color: '#64748B', fontSize: 12, lineHeight: 18, fontWeight: '500' },
  productRight: { alignItems: 'flex-end', gap: 8 },
  productPrice: { color: '#7C3AED', fontSize: 14, fontWeight: '700' },
  productSave: { color: '#10B981', fontSize: 12, fontWeight: '600' },
  statusPill: { backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  statusSelected: { backgroundColor: '#10B981' },
  statusRevert: { backgroundColor: '#F3F4F6' },
  statusSwap: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(124,58,237,0.27)',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusLabel: { color: '#10B981', fontSize: 10, fontWeight: '700' },
  statusLabelSelected: { color: '#FFFFFF' },
  statusLabelSwap: { color: '#7C3AED' },
  statusLabelRevert: { color: '#6B7280' },
  priceCard: { marginHorizontal: 12, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.85)', borderWidth: 0.531, borderColor: 'rgba(167,139,250,0.2)', overflow: 'hidden' },
  priceHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  priceTitle: { color: '#1A1025', fontSize: 13, fontWeight: '700' },
  priceTotalRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  priceTotal: { color: '#7C3AED', fontSize: 14, fontWeight: '700' },
  chevronClosed: { transform: [{ rotate: '180deg' }] },
  priceBody: { borderTopWidth: 0.531, borderTopColor: 'rgba(167,139,250,0.2)', paddingHorizontal: 16, paddingBottom: 16, paddingTop: 4 },
  priceLine: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 8 },
  priceLineLabel: { color: '#9B8EC0', fontSize: 11 },
  priceLineValue: { color: '#1A1025', fontSize: 11, fontWeight: '600' },
  priceGreen: { color: '#10B981' },
  totalRow: { marginTop: 8, paddingTop: 8, borderTopWidth: 0.531, borderTopColor: 'rgba(167,139,250,0.2)', flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { color: '#1A1025', fontSize: 13, fontWeight: '700' },
  totalValue: { color: '#7C3AED', fontSize: 14, fontWeight: '700' },
  checkout: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  book: { flex: 1, height: 44, borderRadius: 12, backgroundColor: '#7C3AED', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  bookLabel: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  cart: { flex: 1, height: 44, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(124,58,237,0.09)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  cartLabel: { color: '#7C3AED', fontSize: 13, fontWeight: '500' },
  savedRow: { marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  savedLabel: { color: '#10A957', fontSize: 12, fontWeight: '500' },
});
