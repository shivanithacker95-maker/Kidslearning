import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Image } from 'react-native';
import { RhymeContent } from '../../data/types';
import { useAudio } from '../../hooks/useAudio';
import { colors, sizes, fontWeights, shadows } from '../../constants/theme';

interface RhymeViewProps {
  content: RhymeContent;
}

export const RhymeView: React.FC<RhymeViewProps> = ({ content }) => {
  const { playSound } = useAudio();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Auto-play audio on mount
    if (content.audio) {
      setTimeout(() => playSound(content.audio), 500);
    }
  }, []);

  const handlePress = () => {
    if (content.audio) {
      playSound(content.audio);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.card}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Text style={styles.title}>{content.title}</Text>

        <Animated.View style={[styles.imageContainer, { opacity: fadeAnim }]}>
          {content.image && (
            <Image source={content.image} style={styles.image} resizeMode="contain" />
          )}
          {!content.image && <Text style={styles.placeholder}>🎵</Text>}
        </Animated.View>

        <View style={styles.linesContainer}>
          {content.lines.map((line, index) => (
            <Text key={index} style={styles.line}>
              {line}
            </Text>
          ))}
        </View>
      </TouchableOpacity>
      <Text style={styles.instruction}>Tap to hear again!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: sizes.paddingL,
  },
  card: {
    width: '100%',
    maxWidth: 450,
    padding: sizes.paddingXL,
    borderRadius: sizes.radiusXL,
    alignItems: 'center',
    backgroundColor: colors.white,
    ...shadows.large,
  },
  title: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.primary,
    marginBottom: sizes.paddingL,
  },
  imageContainer: {
    marginBottom: sizes.paddingL,
  },
  image: {
    width: 180,
    height: 180,
  },
  placeholder: {
    fontSize: sizes.fontXXL * 2,
  },
  linesContainer: {
    width: '100%',
    alignItems: 'center',
  },
  line: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.medium,
    color: colors.text,
    textAlign: 'center',
    marginVertical: sizes.paddingS,
  },
  instruction: {
    fontSize: sizes.fontM,
    color: colors.textLight,
    marginTop: sizes.paddingL,
  },
});
