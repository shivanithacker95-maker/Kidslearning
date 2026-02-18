import { Chapter, Lesson } from '../types';

const actionRhymeLessons: Lesson[] = [
  {
    id: 'rhyme-car',
    type: 'rhyme',
    content: {
      title: 'Car',
      lines: [
        'Little car goes vroom vroom,',
        'Zooming fast across the room!',
      ],
      animation: 'car-move',
      audio: null,
      image: null, // Placeholder: car moving
    },
  },
  {
    id: 'rhyme-rainbow',
    type: 'rhyme',
    content: {
      title: 'Rainbow',
      lines: [
        'Rainbow colors in the sky,',
        'Wave hello and say hi!',
      ],
      animation: 'rainbow-appear',
      audio: null,
      image: null, // Placeholder: rainbow appearing
    },
  },
];

export const actionRhymesChapter: Chapter = {
  id: 'action-rhymes',
  title: 'Action Rhymes',
  ageGroup: '2-3',
  icon: '🚗',
  color: '#748FFC',
  backgroundColor: '#E7EFFF',
  lessons: actionRhymeLessons,
  order: 14,
};
