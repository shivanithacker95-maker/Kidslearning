import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Image } from 'react-native';
import { TapContent } from '../../data/types';
import { useAudio } from '../../hooks/useAudio';
import { colors, sizes, fontWeights, shadows } from '../../constants/theme';

interface TapToLearnViewProps {
  content: TapContent;
}

export const TapToLearnView: React.FC<TapToLearnViewProps> = ({ content }) => {
  const { playSound, speak } = useAudio();
  const bounceAnim = useRef(new Animated.Value(1)).current;
  const hasSpoken = useRef(false);

  // Auto-speak when component loads
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasSpoken.current) {
        hasSpoken.current = true;
        if (content.audio) {
          playSound(content.audio);
        } else {
          speak(content.name);
        }
        // Speak animal sound text after the name
        if (content.soundText) {
          setTimeout(() => speak(content.soundText!), 1000);
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const handlePress = () => {
    // Play bounce animation
    Animated.sequence([
      Animated.timing(bounceAnim, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(bounceAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    // Play audio or speak name
    if (content.audio) {
      playSound(content.audio);
    } else {
      speak(content.name);
    }

    // Play additional sound file (for animals, vehicles, etc.)
    if (content.sound) {
      setTimeout(() => playSound(content.sound), 500);
    }

    // Speak animal sound text after the name
    if (content.soundText) {
      setTimeout(() => speak(content.soundText!), 1000);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.card,
          content.color && { backgroundColor: content.color + '20' },
        ]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Animated.View style={{ transform: [{ scale: bounceAnim }] }}>
          {content.image && (
            <Image source={content.image} style={styles.image} resizeMode="contain" />
          )}
          {!content.image && <Text style={styles.placeholder}>🖼️</Text>}
        </Animated.View>
        <Text style={styles.name}>{content.name}</Text>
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
  image: {
    width: 250,
    height: 250,
    marginBottom: sizes.paddingL,
  },
  placeholder: {
    fontSize: sizes.fontXXL * 3,
    marginBottom: sizes.paddingL,
  },
  name: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  instruction: {
    fontSize: sizes.fontM,
    color: colors.textLight,
    marginTop: sizes.paddingL,
  },
});
