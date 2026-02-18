import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, sizes, fontWeights } from '../../constants/theme';

export const FruitCatcherGame: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catch the Fruits!</Text>
      <View style={styles.gameArea}>
        <Text style={styles.fruit}>🍎</Text>
      </View>
      <Text style={styles.encouragement}>Tap the falling fruits!</Text>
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
    paddingTop: sizes.paddingXL,
  },
  fruit: {
    fontSize: 60,
  },
  encouragement: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.semiBold,
    color: colors.primary,
    textAlign: 'center',
  },
});
