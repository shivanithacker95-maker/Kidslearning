import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, sizes, fontWeights } from '../../constants/theme';

export const ColorMatchGame: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Match the Colors!</Text>
      <View style={styles.gameArea}>
        <Text style={styles.placeholder}>🎨</Text>
      </View>
      <Text style={styles.encouragement}>Drag to match!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: sizes.paddingL,
  },
  title: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: sizes.paddingL,
  },
  gameArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    fontSize: 80,
  },
  encouragement: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.semiBold,
    color: colors.primary,
    textAlign: 'center',
  },
});
