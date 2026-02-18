import { Chapter, Lesson } from '../types';

const numbersRhymeLessons: Lesson[] = [
  {
    id: 'rhyme-one-sun',
    type: 'rhyme',
    content: {
      title: 'One Sun',
      lines: [
        'One bright sun in the sky,',
        'Waving hello way up high!',
      ],
      animation: 'sun-wave',
      audio: null, // Placeholder
      image: null, // Placeholder: sun waving
    },
  },
  {
    id: 'rhyme-two-ducks',
    type: 'rhyme',
    content: {
      title: 'Two Ducks',
      lines: [
        'Two little ducks go quack, quack,',
        'Waddle, waddle — never look back!',
      ],
      animation: 'ducks-walk',
      audio: null,
      image: null, // Placeholder: ducks walking
    },
  },
  {
    id: 'rhyme-three-fish',
    type: 'rhyme',
    content: {
      title: 'Three Fish',
      lines: [
        'Three blue fish swim in the sea,',
        'Splash, splash — 1, 2, 3!',
      ],
      animation: 'fish-swim',
      audio: null,
      image: null, // Placeholder: fish swimming
    },
  },
];

export const numbersRhymesChapter: Chapter = {
  id: 'numbers-rhymes',
  title: 'Numbers Rhymes',
  ageGroup: '2-3',
  icon: '🎵',
  color: '#5C7CFA',
  backgroundColor: '#E7F0FF',
  lessons: numbersRhymeLessons,
  order: 11,
};
