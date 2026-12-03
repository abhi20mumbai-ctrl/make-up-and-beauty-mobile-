import { useState, type ReactNode } from 'react';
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

import { AppTheme, Palette } from '@/constants/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'active';
export type ButtonSize = 'small' | 'medium' | 'large';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
};

export function Button({
  label,
  variant = 'primary',
  size = 'large',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'right',
  style,
  labelStyle,
  onHoverIn,
  onHoverOut,
  ...pressableProps
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const isInteractive = !disabled && !loading;

  return (
    <Pressable
      {...pressableProps}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={!isInteractive}
      onHoverIn={(event) => {
        setHovered(true);
        onHoverIn?.(event);
      }}
      onHoverOut={(event) => {
        setHovered(false);
        onHoverOut?.(event);
      }}
      style={({ pressed }) =>
        [
          styles.base,
          styles[size],
          styles[variant],
          hovered && isInteractive && styles[`${variant}Hovered`],
          pressed && isInteractive && styles[`${variant}Pressed`],
          (!isInteractive) && styles.disabled,
          style,
        ] as StyleProp<ViewStyle>
      }
    >
      {iconPosition === 'left' && icon ? <View style={styles.iconLeft}>{icon}</View> : null}
      <Text
        style={[
          styles.label,
          styles[`${variant}Label`],
          (disabled || loading) && styles.disabledLabel,
          labelStyle,
        ]}
      >
        {loading ? 'Loading...' : label}
      </Text>
      {iconPosition === 'right' && icon ? <View style={styles.iconRight}>{icon}</View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
  },
  small: {
    height: 36,
  },
  medium: {
    height: 40,
  },
  large: {
    height: 44,
  },
  primary: {
    backgroundColor: Palette.primaryButton,
  },
  primaryHovered: {
    backgroundColor: Palette.primary,
  },
  primaryPressed: {
    backgroundColor: Palette.primary,
    opacity: 0.88,
  },
  primaryLabel: {
    color: Palette.white,
  },
  active: {
    backgroundColor: Palette.brandPurple,
  },
  activeHovered: {
    backgroundColor: Palette.brandPurple,
    opacity: 0.92,
  },
  activePressed: {
    backgroundColor: Palette.brandPurple,
    opacity: 0.84,
  },
  activeLabel: {
    color: Palette.white,
  },
  secondary: {
    backgroundColor: Palette.surfaceRaised,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  secondaryHovered: {
    backgroundColor: Palette.surface,
  },
  secondaryPressed: {
    backgroundColor: Palette.border,
  },
  secondaryLabel: {
    color: Palette.ink,
  },
  disabled: {
    opacity: 0.5,
  },
  disabledLabel: {
    opacity: 0.8,
  },
  label: {
    ...AppTheme.typography.button,
  },
  iconLeft: {
    marginRight: 10,
  },
  iconRight: {
    marginLeft: 10,
  },
});
