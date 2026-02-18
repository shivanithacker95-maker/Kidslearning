import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Image } from 'react-native';
import { NumberContent } from '../../data/types';
import { useAudio } from '../../hooks/useAudio';
import { colors, sizes, fontWeights, shadows } from '../../constants/theme';

interface NumberLessonViewProps {
  content: NumberContent;
}

export const NumberLessonView: React.FC<NumberLessonViewProps> = ({ content }) => {
  const { playSound, speak } = useAudio();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const hasSpoken = useRef(false);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, []);

  // Auto-speak when component loads
  useEffect(() => {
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
  }, []);

  const handlePress = () => {
    if (content.audio) {
      playSound(content.audio);
    } else {
      speak(content.word);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.card}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Text style={styles.number}>{content.number}</Text>
        <Animated.View style={[styles.imageContainer, { transform: [{ scale: scaleAnim }] }]}>
          {content.image && (
            <Image source={content.image} style={styles.image} resizeMode="contain" />
          )}
          {!content.image && <Text style={styles.placeholder}>🖼️</Text>}
        </Animated.View>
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
    backgroundColor: colors.white,
    ...shadows.large,
  },
  number: {
    fontSize: sizes.fontXXL * 2,
    fontWeight: fontWeights.bold,
    color: colors.primary,
    marginBottom: sizes.paddingL,
  },
  imageContainer: {
    marginBottom: sizes.paddingL,
  },
  image: {
    width: 200,
    height: 200,
  },
  placeholder: {
    fontSize: sizes.fontXXL * 2,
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
