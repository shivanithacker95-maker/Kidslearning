import { Chapter, Lesson, NumberContent } from '../types';

const numberLessons: Lesson[] = [
  {
    id: 'number-1',
    type: 'number',
    content: {
      number: 1,
      word: 'One',
      objects: ['apple'],
      image: require('../../../assets/images/numbers/1.png'),
      audio: null,
      animation: 'fade-in',
    } as NumberContent,
  },
  {
    id: 'number-2',
    type: 'number',
    content: {
      number: 2,
      word: 'Two',
      objects: ['mango', 'mango'],
      image: require('../../../assets/images/numbers/2.png'),
      audio: null,
      animation: 'fade-in',
    } as NumberContent,
  },
  {
    id: 'number-3',
    type: 'number',
    content: {
      number: 3,
      word: 'Three',
      objects: ['fish', 'fish', 'fish'],
      image: require('../../../assets/images/numbers/3.png'),
      audio: null,
      animation: 'fade-in',
    } as NumberContent,
  },
  {
    id: 'number-4',
    type: 'number',
    content: {
      number: 4,
      word: 'Four',
      objects: ['balloon', 'balloon', 'balloon', 'balloon'],
      image: require('../../../assets/images/numbers/4.png'),
      audio: null,
      animation: 'bounce',
    } as NumberContent,
  },
  {
    id: 'number-5',
    type: 'number',
    content: {
      number: 5,
      word: 'Five',
      objects: ['star', 'star', 'star', 'star', 'star'],
      image: require('../../../assets/images/numbers/5.png'),
      audio: null,
      animation: 'scale',
    } as NumberContent,
  },
  {
    id: 'number-6',
    type: 'number',
    content: {
      number: 6,
      word: 'Six',
      objects: ['heart', 'heart', 'heart', 'heart', 'heart', 'heart'],
      image: require('../../../assets/images/numbers/6.png'),
      audio: null,
      animation: 'fade-in',
    } as NumberContent,
  },
  {
    id: 'number-7',
    type: 'number',
    content: {
      number: 7,
      word: 'Seven',
      objects: ['flower', 'flower', 'flower', 'flower', 'flower', 'flower', 'flower'],
      image: require('../../../assets/images/numbers/7.png'),
      audio: null,
      animation: 'bounce',
    } as NumberContent,
  },
  {
    id: 'number-8',
    type: 'number',
    content: {
      number: 8,
      word: 'Eight',
      objects: ['butterfly', 'butterfly', 'butterfly', 'butterfly', 'butterfly', 'butterfly', 'butterfly', 'butterfly'],
      image: require('../../../assets/images/numbers/8.png'),
      audio: null,
      animation: 'fade-in',
    } as NumberContent,
  },
  {
    id: 'number-9',
    type: 'number',
    content: {
      number: 9,
      word: 'Nine',
      objects: ['circle', 'circle', 'circle', 'circle', 'circle', 'circle', 'circle', 'circle', 'circle'],
      image: require('../../../assets/images/numbers/9.png'),
      audio: null,
      animation: 'scale',
    } as NumberContent,
  },
  {
    id: 'number-10',
    type: 'number',
    content: {
      number: 10,
      word: 'Ten',
      objects: ['dot', 'dot', 'dot', 'dot', 'dot', 'dot', 'dot', 'dot', 'dot', 'dot'],
      image: require('../../../assets/images/numbers/10.png'),
      audio: null,
      animation: 'fade-in',
    } as NumberContent,
  },
];

export const numbersChapter: Chapter = {
  id: 'numbers',
  title: 'Numbers',
  ageGroup: '2-3',
  icon: '🔢',
  color: '#00CED1',
  backgroundColor: '#7FFFD4',
  lessons: numberLessons,
  order: 2,
};
