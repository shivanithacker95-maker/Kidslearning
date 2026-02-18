import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { GamePlayerNavigationProp, GamePlayerRouteProp } from '../navigation/types';
import { BubblePopGame } from '../components/games/BubblePopGame';
import { FruitCatcherGame } from '../components/games/FruitCatcherGame';
import { ColorMatchGame } from '../components/games/ColorMatchGame';
import { AnimalSoundGame } from '../components/games/AnimalSoundGame';
import { ShapeSortGame } from '../components/games/ShapeSortGame';
import { colors, sizes, fontWeights } from '../constants/theme';
import { getGameById } from '../data/games';

export const GamePlayerScreen: React.FC = () => {
  const navigation = useNavigation<GamePlayerNavigationProp>();
  const route = useRoute<GamePlayerRouteProp>();
  const { gameId } = route.params;

  const game = getGameById(gameId);
  if (!game) return null;

  const renderGame = () => {
    switch (game.component) {
      case 'BubblePopGame':
        return <BubblePopGame />;
      case 'FruitCatcherGame':
        return <FruitCatcherGame />;
      case 'ColorMatchGame':
        return <ColorMatchGame />;
      case 'AnimalSoundGame':
        return <AnimalSoundGame />;
      case 'ShapeSortGame':
        return <ShapeSortGame />;
      default:
        return <Text>Game not found</Text>;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.button}>
          <Text style={styles.buttonText}>✕ Exit</Text>
        </TouchableOpacity>
      </View>

      {renderGame()}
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
});
