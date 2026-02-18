import { Chapter, Lesson } from '../types';

const foodLessons: Lesson[] = [
  {
    id: 'food-milk',
    type: 'tap-to-learn',
    content: {
      id: 'milk',
      name: 'Milk',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'food-eggs',
    type: 'tap-to-learn',
    content: {
      id: 'eggs',
      name: 'Eggs',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'food-bread',
    type: 'tap-to-learn',
    content: {
      id: 'bread',
      name: 'Bread',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'food-rice',
    type: 'tap-to-learn',
    content: {
      id: 'rice',
      name: 'Rice',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'food-cheese',
    type: 'tap-to-learn',
    content: {
      id: 'cheese',
      name: 'Cheese',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'food-butter',
    type: 'tap-to-learn',
    content: {
      id: 'butter',
      name: 'Butter',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
];

export const foodItemsChapter: Chapter = {
  id: 'food-items',
  title: 'Food Items',
  ageGroup: '2-3',
  icon: '🥛',
  color: '#FFA94D',
  backgroundColor: '#FFF4E6',
  lessons: foodLessons,
  order: 7,
};
