import { GameConfig } from './types';

export const games: GameConfig[] = [
  {
    id: 'bubble-pop',
    title: 'Pop Bubbles',
    description: 'Tap the bubbles to pop them!',
    ageGroup: '2-3',
    icon: '🫧',
    color: '#4ECDC4',
    component: 'BubblePopGame',
  },
  {
    id: 'fruit-catcher',
    title: 'Catch Fruits',
    description: 'Tap the falling fruits!',
    ageGroup: '2-3',
    icon: '🍎',
    color: '#FF6B6B',
    component: 'FruitCatcherGame',
  },
  {
    id: 'color-match',
    title: 'Color Match',
    description: 'Match colors to baskets!',
    ageGroup: '2-3',
    icon: '🎨',
    color: '#FFE66D',
    component: 'ColorMatchGame',
  },
  {
    id: 'animal-sounds',
    title: 'Animal Sounds',
    description: 'Tap animals to hear sounds!',
    ageGroup: '2-3',
    icon: '🐶',
    color: '#9775FA',
    component: 'AnimalSoundGame',
  },
  {
    id: 'shape-sort',
    title: 'Sort Shapes',
    description: 'Match shapes to slots!',
    ageGroup: '2-3',
    icon: '⬛',
    color: '#F59F00',
    component: 'ShapeSortGame',
  },
];

export const getGamesByAgeGroup = (ageGroup: string): GameConfig[] => {
  return games.filter(game => game.ageGroup === ageGroup);
};

export const getGameById = (id: string): GameConfig | undefined => {
  return games.find(game => game.id === id);
};
