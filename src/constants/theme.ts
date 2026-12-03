/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Palette = {
  white: '#FFFFFF',
  ink: '#1C1B1A',
  inkSecondary: '#60646C',
  surface: '#F1EFEE',
  surfaceRaised: '#F7F4F2',
  border: '#D6D9DD',
  Orange: '#F47C20',
  primary: '#2A4067',
  primaryButton: 'rgba(42,64,103,0.72)',
  primarySoft: '#607AA7',
  success: '#2FAF9F',
  error: '#C94A55',
  imageOverlayLight: 'rgba(236,236,236,0.28)',
  imageOverlayMid: 'rgba(220,220,220,0.34)',
  imageOverlayStrong: 'rgba(205,205,205,0.48)',
  bottomOverlayStart: 'rgba(255,255,255,0)',
  bottomOverlayMid: 'rgba(255,255,255,0.28)',
  bottomOverlayEnd: 'rgba(255,255,255,0.62)',
  shadowInk: '#0F172A',
  linkBlue: '#3C87F7',
  purple: '#86198F',
  brandPurple: '#AF43F1',
  indigoBlue: '#2F3E8F',
  blue: '#1F6BAE',
  brightBlue: '#3C9FFE',
  cobaltBlue: '#0274DF',
  iconBlue: '#208AEF',
} as const;

export const AppTheme = {
  colors: Palette,
  radius: {
    sm: 8,
    md: 16,
    lg: 18,
    xl: 24,
    pill: 999,
  },
  typography: {
    display: {
      fontSize: 30,
      lineHeight: 36,
      fontWeight: '700',
    },
    body: {
      fontSize: 16,
      lineHeight: 22,
      fontWeight: '400',
    },
    button: {
      fontSize: 18,
      lineHeight: 24,
      fontWeight: '700',
    },
  },
} as const;

export const Colors = {
  light: {
    text: Palette.ink,
    background: Palette.surface,
    backgroundElement: Palette.surfaceRaised,
    backgroundSelected: '#E0E1E6',
    textSecondary: Palette.inkSecondary,
    primary: Palette.primary,
    accent: Palette.Orange,
    border: Palette.border,
    success: Palette.success,
    error: Palette.error,
  },
  dark: {
    text: Palette.white,
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
    primary: Palette.primary,
    accent: Palette.Orange,
    border: '#4A4D52',
    success: Palette.success,
    error: Palette.error,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
