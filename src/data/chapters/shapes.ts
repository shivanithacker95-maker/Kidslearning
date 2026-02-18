import { Chapter, Lesson } from '../types';

const shapeLessons: Lesson[] = [
  {
    id: 'shape-circle',
    type: 'tap-to-learn',
    content: {
      id: 'circle',
      name: 'Circle',
      image: null, // Placeholder: circle shape with matching object (ball)
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'shape-triangle',
    type: 'tap-to-learn',
    content: {
      id: 'triangle',
      name: 'Triangle',
      image: null, // Placeholder: triangle shape with matching object (pizza slice)
      audio: null,
      animation: 'bounce',
    },
  },
  {
    id: 'shape-square',
    type: 'tap-to-learn',
    content: {
      id: 'square',
      name: 'Square',
      image: null, // Placeholder: square shape with matching object (book)
      audio: null,
      animation: 'bounce',
    },
  },
];

export const shapesChapter: Chapter = {
  id: 'shapes',
  title: 'Shapes',
  ageGroup: '2-3',
  icon: '⬛',
  color: '#F59F00',
  backgroundColor: '#FFF9E6',
  lessons: shapeLessons,
  order: 16,
};
