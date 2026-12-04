import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const icons = {
  camera: require('@assets/images/scanning/upload-camera.svg'),
  library: require('@assets/images/scanning/upload-library.svg'),
  files: require('@assets/images/scanning/upload-files.svg'),
} as const;

export type UploadPhotoSource = keyof typeof icons;

const options: {
  source: UploadPhotoSource;
  emoji: string;
  title: string;
  subtitle: string;
}[] = [
  {
    source: 'camera',
    emoji: '📷',
    title: 'Take a Photo',
    subtitle: 'Use your camera to capture now',
  },
  {
    source: 'library',
    emoji: '🖼',
    title: 'Photo Library',
    subtitle: 'Select from your saved photos',
  },
  {
    source: 'files',
    emoji: '📁',
    title: 'Browse Files',
    subtitle: 'Import from Files or iCloud Drive',
  },
];

type UploadPhotoSheetProps = {
  visible: boolean;
  onClose: () => void;
  onSelect?: (source: UploadPhotoSource) => void;
};

export function UploadPhotoSheet({ visible, onClose, onSelect }: UploadPhotoSheetProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss upload options"
          style={styles.backdrop}
          onPress={onClose}
        />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <View style={styles.handle} />
          <Text style={styles.title}>Upload a Photo</Text>
          <Text style={styles.subtitle}>Choose a source for your skin analysis photo</Text>
          <View style={styles.divider} />
          {options.map((option, index) => (
            <View key={option.source}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={option.title}
                onPress={() => onSelect?.(option.source)}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <LinearGradient
                  colors={['#FDFBFF', '#FAF6FF', '#FFF4FB']}
                  locations={[0.08, 0.58, 0.92]}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={styles.option}
                >
                  <View style={styles.icon}>
                    <Image
                      source={icons[option.source]}
                      style={styles.iconImage}
                      contentFit="fill"
                      accessibilityElementsHidden
                      importantForAccessibility="no"
                    />
                    <Text style={styles.emoji}>{option.emoji}</Text>
                  </View>
                  <View style={styles.copy}>
                    <Text style={styles.optionTitle}>{option.title}</Text>
                    <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                  </View>
                  <Text style={styles.chevron}>›</Text>
                </LinearGradient>
              </Pressable>
              {index < options.length - 1 ? <View style={styles.optionDivider} /> : null}
            </View>
          ))}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancel"
            onPress={onClose}
            style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
          >
            <Text style={styles.cancelLabel}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(23, 29, 28, 0.5)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FAFAFA',
    marginTop: 12,
  },
  title: {
    marginTop: 20,
    marginHorizontal: 20,
    color: '#000000',
    fontSize: 18,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 4,
    marginHorizontal: 20,
    color: '#64748B',
    fontSize: 13,
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E8ED',
    marginTop: 12,
    marginHorizontal: 20,
  },
  option: {
    height: 68,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
    gap: 12,
  },
  icon: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconImage: {
    width: 44,
    height: 44,
  },
  emoji: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 20,
    lineHeight: 44,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  optionTitle: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '500',
  },
  optionSubtitle: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '400',
  },
  chevron: {
    color: '#D1D5DB',
    fontSize: 20,
    lineHeight: 24,
  },
  optionDivider: {
    height: 1,
    backgroundColor: '#E8E8ED',
    marginLeft: 72,
  },
  cancel: {
    height: 52,
    marginTop: 17,
    marginHorizontal: 16,
    borderRadius: 14,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
});
