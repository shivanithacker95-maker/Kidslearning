import { Chapter, Lesson, TapContent } from '../types';

const fruitLessons: Lesson[] = [
  {
    id: 'fruit-apple',
    type: 'tap-to-learn',
    content: {
      id: 'apple',
      name: 'Apple',
      image: require('../../../assets/images/fruits/Apple.png'),
      audio: null,
      animation: 'bounce',
      color: '#FF6B6B',
    } as TapContent,
  },
  {
    id: 'fruit-banana',
    type: 'tap-to-learn',
    content: {
      id: 'banana',
      name: 'Banana',
      image: require('../../../assets/images/fruits/Banana.png'),
      audio: null,
      animation: 'bounce',
      color: '#FFE66D',
    } as TapContent,
  },
  {
    id: 'fruit-blueberry',
    type: 'tap-to-learn',
    content: {
      id: 'blueberry',
      name: 'Blueberry',
      image: require('../../../assets/images/fruits/Blueberry.png'),
      audio: null,
      animation: 'bounce',
      color: '#4A90E2',
    } as TapContent,
  },
  {
    id: 'fruit-grapes',
    type: 'tap-to-learn',
    content: {
      id: 'grapes',
      name: 'Grapes',
      image: require('../../../assets/images/fruits/Grapes.png'),
      audio: null,
      animation: 'bounce',
      color: '#9B59B6',
    } as TapContent,
  },
  {
    id: 'fruit-jackfruit',
    type: 'tap-to-learn',
    content: {
      id: 'jackfruit',
      name: 'Jackfruit',
      image: require('../../../assets/images/fruits/Jackfruit.png'),
      audio: null,
      animation: 'bounce',
      color: '#F39C12',
    } as TapContent,
  },
  {
    id: 'fruit-kiwi',
    type: 'tap-to-learn',
    content: {
      id: 'kiwi',
      name: 'Kiwi',
      image: require('../../../assets/images/fruits/Kiwi.png'),
      audio: null,
      animation: 'bounce',
      color: '#8BC34A',
    } as TapContent,
  },
  {
    id: 'fruit-orange',
    type: 'tap-to-learn',
    content: {
      id: 'orange',
      name: 'Orange',
      image: require('../../../assets/images/fruits/Orange.png'),
      audio: null,
      animation: 'bounce',
      color: '#FF8C00',
    } as TapContent,
  },
  {
    id: 'fruit-papaya',
    type: 'tap-to-learn',
    content: {
      id: 'papaya',
      name: 'Papaya',
      image: require('../../../assets/images/fruits/Papaya.png'),
      audio: null,
      animation: 'bounce',
      color: '#FF6347',
    } as TapContent,
  },
  {
    id: 'fruit-pineapple',
    type: 'tap-to-learn',
    content: {
      id: 'pineapple',
      name: 'Pineapple',
      image: require('../../../assets/images/fruits/Pineapple.png'),
      audio: null,
      animation: 'bounce',
      color: '#FFD700',
    } as TapContent,
  },
  {
    id: 'fruit-strawberry',
    type: 'tap-to-learn',
    content: {
      id: 'strawberry',
      name: 'Strawberry',
      image: require('../../../assets/images/fruits/Strawberry.png'),
      audio: null,
      animation: 'bounce',
      color: '#E74C3C',
    } as TapContent,
  },
];

export const fruitsChapter: Chapter = {
  id: 'fruits',
  title: 'Fruits',
  ageGroup: '2-3',
  icon: '🍎',
  color: '#FF6347',
  backgroundColor: '#FFE4B5',
  lessons: fruitLessons,
  order: 3,
};
