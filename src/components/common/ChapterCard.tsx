import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, sizes, fontWeights, shadows } from '../../constants/theme';

interface ChapterCardProps {
  title: string;
  icon: string;
  color: string;
  backgroundColor: string;
  onPress: () => void;
}

export const ChapterCard: React.FC<ChapterCardProps> = ({
  title,
  icon,
  color,
  backgroundColor,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.container}>
      <LinearGradient
        colors={[backgroundColor, `${backgroundColor}EE`]}
        style={styles.gradient}
      >
        <View style={[styles.iconContainer, { backgroundColor: color }]}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: sizes.chapterCardSize,
    height: sizes.chapterCardSize,
    borderRadius: sizes.chapterCardBorderRadius,
    overflow: 'hidden',
    margin: sizes.paddingS,
    ...shadows.medium,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: sizes.paddingM,
  },
  iconContainer: {
    width: sizes.iconXL,
    height: sizes.iconXL,
    borderRadius: sizes.iconXL / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: sizes.paddingS,
  },
  icon: {
    fontSize: sizes.iconL,
  },
  title: {
    fontSize: sizes.fontM,
    fontWeight: fontWeights.bold,
    color: colors.text,
    textAlign: 'center',
  },
});
