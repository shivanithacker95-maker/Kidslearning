import { Chapter, Lesson, TapContent } from '../types';

const colorLessons: Lesson[] = [
  {
    id: 'color-red',
    type: 'tap-to-learn',
    content: {
      id: 'red',
      name: 'Red',
      image: require('../../../assets/images/colors/red.png'),
      audio: null,
      color: '#FF6B6B',
      animation: 'bounce',
    } as TapContent,
  },
  {
    id: 'color-blue',
    type: 'tap-to-learn',
    content: {
      id: 'blue',
      name: 'Blue',
      image: require('../../../assets/images/colors/Blue.png'),
      audio: null,
      color: '#4DABF7',
      animation: 'bounce',
    } as TapContent,
  },
  {
    id: 'color-yellow',
    type: 'tap-to-learn',
    content: {
      id: 'yellow',
      name: 'Yellow',
      image: require('../../../assets/images/colors/Yellow.png'),
      audio: null,
      color: '#FFE66D',
      animation: 'bounce',
    } as TapContent,
  },
  {
    id: 'color-green',
    type: 'tap-to-learn',
    content: {
      id: 'green',
      name: 'Green',
      image: require('../../../assets/images/colors/Green.png'),
      audio: null,
      color: '#51CF66',
      animation: 'bounce',
    } as TapContent,
  },
  {
    id: 'color-orange',
    type: 'tap-to-learn',
    content: {
      id: 'orange',
      name: 'Orange',
      image: require('../../../assets/images/colors/Orange-color.png'),
      audio: null,
      color: '#FFA94D',
      animation: 'bounce',
    } as TapContent,
  },
  {
    id: 'color-purple',
    type: 'tap-to-learn',
    content: {
      id: 'purple',
      name: 'Purple',
      image: require('../../../assets/images/colors/Purple.png'),
      audio: null,
      color: '#9775FA',
      animation: 'bounce',
    } as TapContent,
  },
  {
    id: 'color-pink',
    type: 'tap-to-learn',
    content: {
      id: 'pink',
      name: 'Pink',
      image: require('../../../assets/images/colors/Pink.png'),
      audio: null,
      color: '#FF6B9D',
      animation: 'bounce',
    } as TapContent,
  },
];

export const colorsChapter: Chapter = {
  id: 'colors',
  title: 'Colors',
  ageGroup: '2-3',
  icon: '🎨',
  color: '#FF6B9D',
  backgroundColor: '#FFE4F0',
  lessons: colorLessons,
  order: 4,
};
