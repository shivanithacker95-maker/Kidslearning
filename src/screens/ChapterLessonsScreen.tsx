import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ChapterLessonsNavigationProp, ChapterLessonsRouteProp } from '../navigation/types';
import { colors, sizes, fontWeights, shadows } from '../constants/theme';
import { allChapters } from '../data/chapters';
import { AlphabetContent, NumberContent, TapContent } from '../data/types';

export const ChapterLessonsScreen: React.FC = () => {
  const navigation = useNavigation<ChapterLessonsNavigationProp>();
  const route = useRoute<ChapterLessonsRouteProp>();
  const { chapterId } = route.params;

  const chapter = allChapters.find((c) => c.id === chapterId);

  if (!chapter) {
    return null;
  }

  const handleLessonPress = (lessonIndex: number) => {
    navigation.navigate('LessonPlayer', {
      chapterId,
      lessonIndex,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{chapter.title}</Text>
        <View style={styles.placeholder} />
      </View>

      <FlatList
        data={chapter.lessons}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
        renderItem={({ item, index }) => {
          // Render based on lesson type
          if (item.type === 'alphabet') {
            const content = item.content as AlphabetContent;
            return (
              <TouchableOpacity
                style={[styles.lessonCard, { backgroundColor: chapter.backgroundColor }]}
                onPress={() => handleLessonPress(index)}
              >
                <Image
                  source={content.image}
                  style={styles.lessonImage}
                  resizeMode="contain"
                  fadeDuration={0}
                />
              </TouchableOpacity>
            );
          }

          if (item.type === 'number') {
            const content = item.content as NumberContent;
            return (
              <TouchableOpacity
                style={[styles.lessonCard, { backgroundColor: chapter.backgroundColor }]}
                onPress={() => handleLessonPress(index)}
              >
                <Image
                  source={content.image}
                  style={styles.lessonImage}
                  resizeMode="contain"
                  fadeDuration={0}
                />
              </TouchableOpacity>
            );
          }

          if (item.type === 'tap-to-learn') {
            const content = item.content as TapContent;
            return (
              <TouchableOpacity
                style={[styles.lessonCard, { backgroundColor: chapter.backgroundColor }]}
                onPress={() => handleLessonPress(index)}
              >
                <Image
                  source={content.image}
                  style={styles.lessonImage}
                  resizeMode="contain"
                  fadeDuration={0}
                />
              </TouchableOpacity>
            );
          }

          // Default fallback for other lesson types
          return (
            <TouchableOpacity
              style={[styles.lessonCard, { backgroundColor: chapter.backgroundColor }]}
              onPress={() => handleLessonPress(index)}
            >
              <Text style={styles.lessonNumber}>{index + 1}</Text>
              <Text style={styles.lessonIcon}>{chapter.icon}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: sizes.paddingL,
    paddingTop: sizes.paddingXL,
  },
  backButton: {
    padding: sizes.paddingM,
  },
  backText: {
    fontSize: sizes.fontL,
    color: colors.primary,
    fontWeight: fontWeights.semiBold,
  },
  title: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  placeholder: {
    width: 60,
  },
  list: {
    padding: sizes.paddingL,
    alignItems: 'center',
  },
  lessonCard: {
    width: sizes.lessonItemSize,
    height: sizes.lessonItemSize,
    margin: sizes.paddingM,
    padding: sizes.paddingS,
    borderRadius: sizes.lessonItemBorderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  lessonNumber: {
    fontSize: sizes.fontL,
    fontWeight: fontWeights.bold,
    color: colors.text,
    marginBottom: sizes.paddingS,
  },
  lessonIcon: {
    fontSize: sizes.iconL,
  },
  lessonLetter: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
    marginTop: -sizes.paddingXS,
    marginBottom: sizes.paddingXS / 2,
  },
  lessonImage: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  lessonWord: {
    fontSize: sizes.fontM,
    fontWeight: fontWeights.medium,
    color: colors.text,
  },
});
