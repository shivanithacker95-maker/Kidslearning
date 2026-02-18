import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, sizes, fontWeights } from '../../constants/theme';

export const LoadingScreen: React.FC = () => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.mascot, { transform: [{ scale: scaleAnim }] }]}>
        🐻
      </Animated.Text>
      <Text style={styles.text}>Loading...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mascot: {
    fontSize: sizes.fontXXL * 2,
    marginBottom: sizes.paddingL,
  },
  text: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.semiBold,
    color: colors.text,
  },
});
