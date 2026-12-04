import { useState, type ReactNode } from 'react';
import { Image } from 'expo-image';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ICON_SIZE = {
  back: { width: 17.9963, height: 17.9963 },
  share: { width: 18, height: 18 },
  settings: { width: 18, height: 18 },
} as const;

const ICONS = {
  back: require('@assets/icons/navbar/back.svg'),
  share: require('@assets/icons/navbar/share.svg'),
  settings: require('@assets/icons/navbar/settings.svg'),
} as const;

export const NavbarColors = {
  background: '#FFFFFF',
  title: '#7C3AED',
  subtitle: 'rgba(94, 118, 144, 0.84)',
  backButton: '#FFFFFF',
  backButtonBorder: '#F3E8FF',
  action: '#F8F7FF',
} as const;

export type NavbarIconName = keyof typeof ICONS;

export type NavbarAction = {
  key: string;
  icon: ReactNode;
  accessibilityLabel: string;
  onPress?: PressableProps['onPress'];
  backgroundColor?: string;
};

export type NavbarProps = {
  title?: string;
  subtitle?: string;
  backgroundColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  backButtonBackgroundColor?: string;
  backButtonBorderColor?: string;
  actionBackgroundColor?: string;
  paddingHorizontal?: number;
  paddingVertical?: number;
  showBackButton?: boolean;
  backIcon?: ReactNode;
  onBackPress?: PressableProps['onPress'];
  /** Replaces the default share and settings actions. Pass an empty array to hide them. */
  actions?: NavbarAction[];
  onSharePress?: PressableProps['onPress'];
  onSettingsPress?: PressableProps['onPress'];
  /** Adds the top safe-area inset so the bar clears the status bar. */
  safeAreaTop?: boolean;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
};

export function NavbarIcon({ name }: { name: NavbarIconName }) {
  const size = ICON_SIZE[name];

  return (
    <Image
      source={ICONS[name]}
      style={{ width: size.width, height: size.height }}
      contentFit="fill"
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  );
}

export function Navbar({
  title = 'Real time Scanner',
  subtitle = 'Scan items instantly in real time',
  backgroundColor = NavbarColors.background,
  titleColor = NavbarColors.title,
  subtitleColor = NavbarColors.subtitle,
  backButtonBackgroundColor = NavbarColors.backButton,
  backButtonBorderColor = NavbarColors.backButtonBorder,
  actionBackgroundColor = NavbarColors.action,
  paddingHorizontal = 16,
  paddingVertical = 12,
  showBackButton = true,
  backIcon,
  onBackPress,
  actions,
  onSharePress,
  onSettingsPress,
  safeAreaTop = true,
  style,
  titleStyle,
  subtitleStyle,
}: NavbarProps) {
  const insets = useSafeAreaInsets();
  const resolvedActions: NavbarAction[] =
    actions ??
    [
      {
        key: 'share',
        accessibilityLabel: 'Share',
        onPress: onSharePress,
        icon: <NavbarIcon name="share" />,
      },
      {
        key: 'settings',
        accessibilityLabel: 'Settings',
        onPress: onSettingsPress,
        icon: <NavbarIcon name="settings" />,
      },
    ];

  return (
    <View
      accessibilityRole="header"
      style={[
        styles.bar,
        {
          backgroundColor,
          paddingHorizontal,
          paddingTop: (safeAreaTop ? insets.top : 0) + paddingVertical,
          paddingBottom: paddingVertical,
        },
        style,
      ]}
    >
      <View style={styles.leading}>
        {showBackButton ? (
          <CircleButton
            size={28}
            backgroundColor={backButtonBackgroundColor}
            borderColor={backButtonBorderColor}
            shadow
            accessibilityLabel="Go back"
            onPress={onBackPress}
          >
            {backIcon ?? <NavbarIcon name="back" />}
          </CircleButton>
        ) : null}
        <View style={styles.copy}>
          <Text
            numberOfLines={1}
            style={[styles.title, { color: titleColor }, titleStyle]}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              numberOfLines={1}
              style={[styles.subtitle, { color: subtitleColor }, subtitleStyle]}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
      {resolvedActions.length > 0 ? (
        <View style={styles.actions}>
          {resolvedActions.map((action) => (
            <CircleButton
              key={action.key}
              size={36}
              backgroundColor={action.backgroundColor ?? actionBackgroundColor}
              accessibilityLabel={action.accessibilityLabel}
              onPress={action.onPress}
            >
              {action.icon}
            </CircleButton>
          ))}
        </View>
      ) : null}
    </View>
  );
}

type CircleButtonProps = {
  size: number;
  backgroundColor: string;
  borderColor?: string;
  shadow?: boolean;
  accessibilityLabel: string;
  onPress?: PressableProps['onPress'];
  children: ReactNode;
};

function CircleButton({
  size,
  backgroundColor,
  borderColor,
  shadow = false,
  accessibilityLabel,
  onPress,
  children,
}: CircleButtonProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={({ pressed }) => [
        styles.circle,
        shadow && styles.shadow,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
          borderColor: borderColor ?? 'transparent',
          borderWidth: borderColor ? 0.531 : 0,
        },
        (hovered || pressed) && styles.pressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leading: {
    flex: 1,
    minWidth: 0,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  copy: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    letterSpacing: -0.6,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '400',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 8,
    flexShrink: 0,
  },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 1,
  },
  pressed: {
    opacity: 0.75,
  },
});
