import { AgeGroup } from './types';
import { allChapters } from './chapters';

export const ageGroups: AgeGroup[] = [
  {
    id: '2-3',
    range: '2-3 years',
    enabled: true,
    chapters: allChapters,
  },
  {
    id: '3-4',
    range: '3-4 years',
    enabled: false, // Placeholder for future
    chapters: [],
  },
  {
    id: '4-5',
    range: '4-5 years',
    enabled: false, // Placeholder for future
    chapters: [],
  },
];

export const getAgeGroupById = (id: string): AgeGroup | undefined => {
  return ageGroups.find(group => group.id === id);
};

export const getEnabledAgeGroups = (): AgeGroup[] => {
  return ageGroups.filter(group => group.enabled);
};
