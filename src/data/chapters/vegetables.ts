import { Chapter, Lesson } from '../types';

const vegetableLessons: Lesson[] = [
  {
    id: 'veg-carrot',
    type: 'tap-to-learn',
    content: {
      id: 'carrot',
      name: 'Carrot',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'veg-tomato',
    type: 'tap-to-learn',
    content: {
      id: 'tomato',
      name: 'Tomato',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'veg-potato',
    type: 'tap-to-learn',
    content: {
      id: 'potato',
      name: 'Potato',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'veg-broccoli',
    type: 'tap-to-learn',
    content: {
      id: 'broccoli',
      name: 'Broccoli',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'veg-cucumber',
    type: 'tap-to-learn',
    content: {
      id: 'cucumber',
      name: 'Cucumber',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'veg-peas',
    type: 'tap-to-learn',
    content: {
      id: 'peas',
      name: 'Peas',
      image: null,
      audio: null,
      animation: 'bounce',
    },
  },
];

export const vegetablesChapter: Chapter = {
  id: 'vegetables',
  title: 'Vegetables',
  ageGroup: '2-3',
  icon: '🥕',
  color: '#A9E34B',
  backgroundColor: '#F6FFE6',
  lessons: vegetableLessons,
  order: 9,
};
