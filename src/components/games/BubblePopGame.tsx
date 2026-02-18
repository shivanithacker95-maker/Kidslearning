import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, sizes, fontWeights } from '../../constants/theme';

export const BubblePopGame: React.FC = () => {
  const [score, setScore] = useState(0);

  const popBubble = () => {
    setScore(score + 1);
    // Play pop sound here
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pop the Bubbles!</Text>

      {/* Placeholder for bubble animation */}
      <View style={styles.gameArea}>
        <TouchableOpacity style={styles.bubble} onPress={popBubble}>
          <Text style={styles.bubbleText}>🫧</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.encouragement}>Great job!</Text>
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
  bubble: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleText: {
    fontSize: 80,
  },
  encouragement: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.semiBold,
    color: colors.primary,
    textAlign: 'center',
  },
});
