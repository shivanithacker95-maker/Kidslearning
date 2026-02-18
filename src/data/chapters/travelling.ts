import { Chapter, Lesson } from '../types';

const travellingLessons: Lesson[] = [
  {
    id: 'vehicle-train',
    type: 'tap-to-learn',
    content: {
      id: 'train',
      name: 'Train',
      image: null,
      audio: null,
      animation: 'move',
      sound: null, // Placeholder: train sound
    },
  },
  {
    id: 'vehicle-car',
    type: 'tap-to-learn',
    content: {
      id: 'car',
      name: 'Car',
      image: null,
      audio: null,
      animation: 'move',
      sound: null, // Placeholder: car horn sound
    },
  },
  {
    id: 'vehicle-bike',
    type: 'tap-to-learn',
    content: {
      id: 'bike',
      name: 'Bike',
      image: null,
      audio: null,
      animation: 'move',
      sound: null, // Placeholder: bike bell sound
    },
  },
  {
    id: 'vehicle-boat',
    type: 'tap-to-learn',
    content: {
      id: 'boat',
      name: 'Boat',
      image: null,
      audio: null,
      animation: 'move',
      sound: null, // Placeholder: water sound
    },
  },
  {
    id: 'vehicle-airplane',
    type: 'tap-to-learn',
    content: {
      id: 'airplane',
      name: 'Airplane',
      image: null,
      audio: null,
      animation: 'fly',
      sound: null, // Placeholder: airplane sound
    },
  },
  {
    id: 'vehicle-bus',
    type: 'tap-to-learn',
    content: {
      id: 'bus',
      name: 'Bus',
      image: null,
      audio: null,
      animation: 'move',
      sound: null, // Placeholder: bus horn sound
    },
  },
];

export const travellingChapter: Chapter = {
  id: 'travelling',
  title: 'Travelling',
  ageGroup: '2-3',
  icon: '🚂',
  color: '#748FFC',
  backgroundColor: '#EDF0FF',
  lessons: travellingLessons,
  order: 8,
};
