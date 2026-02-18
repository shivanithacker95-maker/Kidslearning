import { Chapter, Lesson } from '../types';

const birdLessons: Lesson[] = [
  {
    id: 'bird-parrot',
    type: 'tap-to-learn',
    content: {
      id: 'parrot',
      name: 'Parrot',
      image: null,
      audio: null,
      animation: 'fly',
      sound: null, // Placeholder: parrot sound
    },
  },
  {
    id: 'bird-peacock',
    type: 'tap-to-learn',
    content: {
      id: 'peacock',
      name: 'Peacock',
      image: null,
      audio: null,
      animation: 'fly',
      sound: null,
    },
  },
  {
    id: 'bird-sparrow',
    type: 'tap-to-learn',
    content: {
      id: 'sparrow',
      name: 'Sparrow',
      image: null,
      audio: null,
      animation: 'fly',
      sound: null, // Placeholder: chirping sound
    },
  },
  {
    id: 'bird-crow',
    type: 'tap-to-learn',
    content: {
      id: 'crow',
      name: 'Crow',
      image: null,
      audio: null,
      animation: 'fly',
      sound: null, // Placeholder: crow caw sound
    },
  },
  {
    id: 'bird-duck',
    type: 'tap-to-learn',
    content: {
      id: 'duck',
      name: 'Duck',
      image: null,
      audio: null,
      animation: 'move',
      sound: null, // Placeholder: quack sound
    },
  },
  {
    id: 'bird-owl',
    type: 'tap-to-learn',
    content: {
      id: 'owl',
      name: 'Owl',
      image: null,
      audio: null,
      animation: 'fly',
      sound: null, // Placeholder: hoot sound
    },
  },
];

export const birdsChapter: Chapter = {
  id: 'birds',
  title: 'Birds',
  ageGroup: '2-3',
  icon: '🦜',
  color: '#4ECDC4',
  backgroundColor: '#E7FFFD',
  lessons: birdLessons,
  order: 6,
};
