import { Chapter, Lesson } from '../types';

const colorsRhymeLessons: Lesson[] = [
  {
    id: 'rhyme-red-ball',
    type: 'rhyme',
    content: {
      title: 'Red Ball',
      lines: [
        'Red ball bouncing high,',
        'Up it goes — to the sky!',
      ],
      animation: 'ball-bounce',
      audio: null,
      image: null, // Placeholder: red ball bouncing
    },
  },
  {
    id: 'rhyme-blue-cloud',
    type: 'rhyme',
    content: {
      title: 'Blue Cloud',
      lines: [
        'Blue cloud floating slow,',
        'Where it goes, we don\'t know!',
      ],
      animation: 'cloud-float',
      audio: null,
      image: null, // Placeholder: blue cloud floating
    },
  },
  {
    id: 'rhyme-yellow-sun',
    type: 'rhyme',
    content: {
      title: 'Yellow Sun',
      lines: [
        'Yellow sun shining bright,',
        'Making everything light!',
      ],
      animation: 'sun-glow',
      audio: null,
      image: null, // Placeholder: yellow sun glowing
    },
  },
];

export const colorsRhymesChapter: Chapter = {
  id: 'colors-rhymes',
  title: 'Colors Rhymes',
  ageGroup: '2-3',
  icon: '🌈',
  color: '#FFA94D',
  backgroundColor: '#FFF5E6',
  lessons: colorsRhymeLessons,
  order: 12,
};
