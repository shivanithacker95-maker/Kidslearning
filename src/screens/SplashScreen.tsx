import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SplashScreenNavigationProp } from '../navigation/types';
import { colors, sizes } from '../constants/theme';
import { config } from '../constants/config';
import { storageService } from '../services/storageService';

export const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const waveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Wave animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Navigate after splash duration
    setTimeout(() => {
      // Always show age selection screen
      navigation.replace('AgeSelection');
    }, config.splashDuration);
  }, []);

  const rotate = waveAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '20deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.mascot, { transform: [{ rotate }] }]}>
        🐻
      </Animated.Text>
      <Text style={styles.title}>Kids Learning</Text>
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
    fontSize: sizes.fontXXL * 3,
    marginBottom: sizes.paddingXL,
  },
  title: {
    fontSize: sizes.fontXXL,
    fontWeight: 'bold',
    color: colors.primary,
  },
});
