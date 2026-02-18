import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { AlphabetContent } from '../../data/types';
import { useAudio } from '../../hooks/useAudio';
import { colors, sizes, fontWeights, shadows } from '../../constants/theme';

interface AlphabetLessonViewProps {
  content: AlphabetContent;
}

export const AlphabetLessonView: React.FC<AlphabetLessonViewProps> = ({ content }) => {
  const { playSound, speak } = useAudio();
  const hasSpoken = useRef(false);

  // Auto-speak when component loads
  useEffect(() => {
    // Longer delay for first time to ensure speech service is ready
    const timer = setTimeout(() => {
      if (!hasSpoken.current) {
        hasSpoken.current = true;
        if (content.audio) {
          playSound(content.audio);
        } else {
          speak(content.word);
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, []); // Only run once when component mounts

  const handlePress = () => {
    if (content.audio) {
      playSound(content.audio);
    } else {
      // Use text-to-speech if no audio file
      speak(content.word);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.card, { backgroundColor: content.color + '20' }]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Text style={styles.letter}>{content.letter}</Text>
        {content.image && (
          <Image source={content.image} style={styles.image} resizeMode="contain" />
        )}
        {!content.image && <Text style={styles.placeholder}>🖼️</Text>}
        <Text style={styles.word}>{content.word}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: sizes.paddingXL,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    padding: sizes.paddingXL,
    borderRadius: sizes.radiusXL,
    alignItems: 'center',
    ...shadows.large,
  },
  letter: {
    fontSize: sizes.fontXXL * 2,
    fontWeight: fontWeights.bold,
    color: colors.text,
    marginBottom: sizes.paddingL,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: sizes.paddingL,
  },
  placeholder: {
    fontSize: sizes.fontXXL * 2,
    marginBottom: sizes.paddingL,
  },
  word: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.semiBold,
    color: colors.text,
  },
  instruction: {
    fontSize: sizes.fontM,
    color: colors.textLight,
    marginTop: sizes.paddingL,
  },
});
