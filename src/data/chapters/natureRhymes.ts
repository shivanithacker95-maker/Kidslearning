import { Chapter, Lesson } from '../types';

const natureRhymeLessons: Lesson[] = [
  {
    id: 'rhyme-ocean',
    type: 'rhyme',
    content: {
      title: 'Ocean',
      lines: [
        'Big blue ocean, wide and deep,',
        'Waves that roll and never sleep.',
      ],
      animation: 'waves-move',
      audio: null,
      image: null, // Placeholder: moving waves
    },
  },
  {
    id: 'rhyme-mountain',
    type: 'rhyme',
    content: {
      title: 'Mountain',
      lines: [
        'Tall, tall mountain touches sky,',
        'Clouds drift slowly passing by.',
      ],
      animation: 'clouds-drift',
      audio: null,
      image: null, // Placeholder: clouds moving
    },
  },
  {
    id: 'rhyme-tree',
    type: 'rhyme',
    content: {
      title: 'Tree',
      lines: [
        'Green tree sways in the breeze,',
        'Whispering secrets to the bees.',
      ],
      animation: 'tree-sway',
      audio: null,
      image: null, // Placeholder: tree swaying
    },
  },
  {
    id: 'rhyme-rain',
    type: 'rhyme',
    content: {
      title: 'Rain',
      lines: [
        'Pitter-patter drops fall down,',
        'Splashing softly on the ground.',
      ],
      animation: 'rain-fall',
      audio: null,
      image: null, // Placeholder: raindrops falling
    },
  },
  {
    id: 'rhyme-sun',
    type: 'rhyme',
    content: {
      title: 'Sun',
      lines: [
        'Golden sun up high above,',
        'Shining warmth and lots of love.',
      ],
      animation: 'sun-glow',
      audio: null,
      image: null, // Placeholder: sun glowing
    },
  },
  {
    id: 'rhyme-moon',
    type: 'rhyme',
    content: {
      title: 'Moon',
      lines: [
        'Little moon up in the night,',
        'Smiling with a silver light.',
      ],
      animation: 'stars-twinkle',
      audio: null,
      image: null, // Placeholder: moon with twinkling stars
    },
  },
];

export const natureRhymesChapter: Chapter = {
  id: 'nature-rhymes',
  title: 'Nature Rhymes',
  ageGroup: '2-3',
  icon: '🌊',
  color: '#4ECDC4',
  backgroundColor: '#E6FFFC',
  lessons: natureRhymeLessons,
  order: 15,
};
