import { Chapter, Lesson } from '../types';

const animalsRhymeLessons: Lesson[] = [
  {
    id: 'rhyme-puppy',
    type: 'rhyme',
    content: {
      title: 'Puppy',
      lines: [
        'Little puppy says bow-wow,',
        'Let\'s play together now!',
      ],
      animation: 'puppy-wag',
      audio: null,
      image: null, // Placeholder: puppy wagging tail
    },
  },
  {
    id: 'rhyme-kitty',
    type: 'rhyme',
    content: {
      title: 'Kitty',
      lines: [
        'Soft little kitty says meow,',
        'Jump up high — wow wow!',
      ],
      animation: 'kitty-jump',
      audio: null,
      image: null, // Placeholder: cat jumping
    },
  },
];

export const animalsRhymesChapter: Chapter = {
  id: 'animals-rhymes',
  title: 'Animals Rhymes',
  ageGroup: '2-3',
  icon: '🐕',
  color: '#FF6B9D',
  backgroundColor: '#FFE7F0',
  lessons: animalsRhymeLessons,
  order: 13,
};
