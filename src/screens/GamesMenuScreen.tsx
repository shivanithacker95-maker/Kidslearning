import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { GamesMenuNavigationProp } from '../navigation/types';
import { colors, sizes, fontWeights, shadows } from '../constants/theme';
import { games } from '../data/games';

export const GamesMenuScreen: React.FC = () => {
  const navigation = useNavigation<GamesMenuNavigationProp>();

  const handleGamePress = (gameId: string) => {
    navigation.navigate('GamePlayer', { gameId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Games</Text>
        <View style={styles.placeholder} />
      </View>

      <FlatList
        data={games}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.gameCard, { backgroundColor: item.color + '20' }]}
            onPress={() => handleGamePress(item.id)}
          >
            <Text style={styles.gameIcon}>{item.icon}</Text>
            <Text style={styles.gameTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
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
    fontSize: sizes.fontXXL,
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
  gameCard: {
    width: sizes.chapterCardSize,
    height: sizes.chapterCardSize,
    margin: sizes.paddingM,
    borderRadius: sizes.chapterCardBorderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.medium,
  },
  gameIcon: {
    fontSize: sizes.iconXL,
    marginBottom: sizes.paddingM,
  },
  gameTitle: {
    fontSize: sizes.fontM,
    fontWeight: fontWeights.bold,
    color: colors.text,
    textAlign: 'center',
  },
});
