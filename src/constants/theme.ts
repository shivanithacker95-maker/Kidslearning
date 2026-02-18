// Child-friendly color palette
export const colors = {
  // Primary colors
  primary: '#FF6B9D',
  secondary: '#4ECDC4',
  accent: '#FFE66D',

  // Background colors
  background: '#FFF5E1',
  cardBackground: '#FFFFFF',

  // Chapter colors
  red: '#FF6B6B',
  orange: '#FFA94D',
  yellow: '#FFE66D',
  green: '#51CF66',
  blue: '#4DABF7',
  purple: '#9775FA',
  pink: '#FF6B9D',
  teal: '#4ECDC4',
  lime: '#A9E34B',
  indigo: '#748FFC',

  // UI colors
  text: '#2C3E50',
  textLight: '#7F8C8D',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#BDC3C7',
  lightGray: '#ECF0F1',

  // Status colors
  success: '#51CF66',
  warning: '#FFE66D',
  error: '#FF6B6B',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
};

// Size constants (minimum touch target 80dp for toddlers)
export const sizes = {
  // Button sizes
  buttonHeight: 80,
  buttonWidth: 200,
  buttonBorderRadius: 20,

  // Chapter card sizes
  chapterCardSize: 140,
  chapterCardBorderRadius: 24,

  // Lesson item sizes
  lessonItemSize: 120,
  lessonItemBorderRadius: 20,

  // Spacing
  paddingXS: 8,
  paddingS: 12,
  paddingM: 16,
  paddingL: 24,
  paddingXL: 32,

  // Font sizes (large for kids)
  fontXS: 14,
  fontS: 18,
  fontM: 24,
  fontL: 32,
  fontXL: 48,
  fontXXL: 64,

  // Border radius
  radiusS: 8,
  radiusM: 12,
  radiusL: 16,
  radiusXL: 24,

  // Icon sizes
  iconS: 32,
  iconM: 48,
  iconL: 64,
  iconXL: 96,
};

// Font weights
export const fontWeights = {
  regular: '400' as '400',
  medium: '500' as '500',
  semiBold: '600' as '600',
  bold: '700' as '700',
};

// Animation durations
export const animations = {
  fast: 200,
  normal: 300,
  slow: 500,
  verySlow: 800,
};

// Shadow styles
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};
