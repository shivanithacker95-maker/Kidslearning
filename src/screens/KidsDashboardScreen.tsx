import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { KidsDashboardNavigationProp } from '../navigation/types';
import { ChapterCard } from '../components/common/ChapterCard';
import { colors, sizes, fontWeights } from '../constants/theme';
import { allChapters } from '../data/chapters';
import { storageService } from '../services/storageService';

export const KidsDashboardScreen: React.FC = () => {
  const navigation = useNavigation<KidsDashboardNavigationProp>();
  const [filteredChapters, setFilteredChapters] = useState(allChapters);

  useEffect(() => {
    loadChaptersForAge();
  }, []);

  const loadChaptersForAge = async () => {
    const selectedAge = await storageService.getSelectedAgeGroup();
    if (selectedAge) {
      const filtered = allChapters.filter((chapter) => chapter.ageGroup === selectedAge);
      setFilteredChapters(filtered);
    } else {
      setFilteredChapters(allChapters);
    }
  };

  const handleChapterPress = (chapterId: string) => {
    navigation.navigate('ChapterLessons', { chapterId });
  };

  const handleGamesPress = () => {
    navigation.navigate('GamesMenu');
  };

  const handleParentPress = () => {
    navigation.navigate('ParentGate', {
      nextScreen: 'ParentDashboard',
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Learn & Play</Text>
        <TouchableOpacity onPress={handleParentPress} style={styles.parentButton}>
          <Text style={styles.parentIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredChapters}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ChapterCard
            title={item.title}
            icon={item.icon}
            color={item.color}
            backgroundColor={item.backgroundColor}
            onPress={() => handleChapterPress(item.id)}
          />
        )}
        ListFooterComponent={
          <View style={styles.gamesContainer}>
            <TouchableOpacity onPress={handleGamesPress} style={styles.gamesButton}>
              <Text style={styles.gamesIcon}>🎮</Text>
              <Text style={styles.gamesText}>Games</Text>
            </TouchableOpacity>
          </View>
        }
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
  title: {
    fontSize: sizes.fontXXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
  },
  parentButton: {
    padding: sizes.paddingM,
  },
  parentIcon: {
    fontSize: sizes.iconL,
  },
  list: {
    padding: sizes.paddingM,
    alignItems: 'center',
  },
  gamesContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: sizes.paddingL,
  },
  gamesButton: {
    width: sizes.chapterCardSize * 2 + sizes.paddingM * 2,
    height: sizes.buttonHeight,
    backgroundColor: colors.primary,
    borderRadius: sizes.radiusXL,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gamesIcon: {
    fontSize: sizes.iconL,
    marginRight: sizes.paddingM,
  },
  gamesText: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.white,
  },
});
