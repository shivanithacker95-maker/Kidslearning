import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LessonPlayerNavigationProp, LessonPlayerRouteProp } from '../navigation/types';
import { AlphabetLessonView } from '../components/lessons/AlphabetLessonView';
import { NumberLessonView } from '../components/lessons/NumberLessonView';
import { TapToLearnView } from '../components/lessons/TapToLearnView';
import { RhymeView } from '../components/lessons/RhymeView';
import { colors, sizes, fontWeights } from '../constants/theme';
import { allChapters } from '../data/chapters';

export const LessonPlayerScreen: React.FC = () => {
  const navigation = useNavigation<LessonPlayerNavigationProp>();
  const route = useRoute<LessonPlayerRouteProp>();
  const { chapterId, lessonIndex: initialIndex } = route.params;

  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const chapter = allChapters.find((c) => c.id === chapterId);
  if (!chapter) return null;

  const currentLesson = chapter.lessons[currentIndex];
  const hasNext = currentIndex < chapter.lessons.length - 1;
  const hasPrev = currentIndex > 0;

  const renderLesson = () => {
    switch (currentLesson.type) {
      case 'alphabet':
        return <AlphabetLessonView key={currentIndex} content={currentLesson.content as any} />;
      case 'number':
        return <NumberLessonView key={currentIndex} content={currentLesson.content as any} />;
      case 'tap-to-learn':
        return <TapToLearnView key={currentIndex} content={currentLesson.content as any} />;
      case 'rhyme':
        return <RhymeView key={currentIndex} content={currentLesson.content as any} />;
      default:
        return <Text>Unknown lesson type</Text>;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.button}>
          <Text style={styles.buttonText}>✕ Exit</Text>
        </TouchableOpacity>
      </View>

      {renderLesson()}

      <View style={styles.navigation}>
        <TouchableOpacity
          onPress={() => setCurrentIndex(currentIndex - 1)}
          disabled={!hasPrev}
          style={[styles.navButton, !hasPrev && styles.disabled]}
        >
          <Text style={styles.navText}>← Prev</Text>
        </TouchableOpacity>

        <Text style={styles.progress}>
          {currentIndex + 1} / {chapter.lessons.length}
        </Text>

        <TouchableOpacity
          onPress={() => setCurrentIndex(currentIndex + 1)}
          disabled={!hasNext}
          style={[styles.navButton, !hasNext && styles.disabled]}
        >
          <Text style={styles.navText}>Next →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: sizes.paddingL,
    paddingTop: sizes.paddingXL,
  },
  button: {
    alignSelf: 'flex-start',
    padding: sizes.paddingM,
  },
  buttonText: {
    fontSize: sizes.fontL,
    color: colors.primary,
    fontWeight: fontWeights.semiBold,
  },
  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: sizes.paddingL,
  },
  navButton: {
    padding: sizes.paddingL,
  },
  navText: {
    fontSize: sizes.fontL,
    color: colors.primary,
    fontWeight: fontWeights.semiBold,
  },
  disabled: {
    opacity: 0.3,
  },
  progress: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.semiBold,
    color: colors.text,
  },
});
