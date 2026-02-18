import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, sizes, fontWeights, shadows } from '../../constants/theme';

interface BigButtonProps {
  title: string;
  onPress: () => void;
  color?: string;
  icon?: string;
  style?: ViewStyle;
  disabled?: boolean;
}

export const BigButton: React.FC<BigButtonProps> = ({
  title,
  onPress,
  color = colors.primary,
  icon,
  style,
  disabled = false,
}) => {
  const gradientColors = [color, `${color}DD`];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[styles.container, style, disabled && styles.disabled]}
    >
      <LinearGradient
        colors={gradientColors}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={styles.title}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: sizes.buttonHeight,
    borderRadius: sizes.buttonBorderRadius,
    overflow: 'hidden',
    ...shadows.medium,
  },
  gradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: sizes.paddingL,
    paddingVertical: sizes.paddingM,
  },
  icon: {
    fontSize: sizes.iconM,
    marginRight: sizes.paddingM,
  },
  title: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.bold,
    color: colors.white,
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
