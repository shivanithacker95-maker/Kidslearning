export type AgeGroupId = '2-3' | '3-4' | '4-5';

export type LessonType =
  | 'alphabet'      // Tap letter → object + voice
  | 'number'        // Tap number → quantity animation
  | 'tap-to-learn'  // Generic tap → voice + animation (fruits, animals, colors, etc.)
  | 'rhyme';        // Display rhyme with animation

// Alphabet lesson content (A → Apple)
export interface AlphabetContent {
  letter: string;
  word: string;
  image: any; // require() asset
  audio: any; // require() asset
  color: string;
}

// Number lesson content (1 → 1 apple)
export interface NumberContent {
  number: number;
  word: string;
  objects: string[];
  image: any;
  audio: any;
  animation: 'fade-in' | 'bounce' | 'scale';
}

// Generic tap-to-learn content (fruits, animals, colors, etc.)
export interface TapContent {
  id: string;
  name: string;
  image: any;
  audio: any;
  animation?: 'bounce' | 'wiggle' | 'move' | 'fly';
  sound?: any; // Additional sound effect (e.g., animal sound)
  soundText?: string; // Text to speak as sound (e.g., "meow" for cat)
  color?: string; // For color lessons
}

// Rhyme content
export interface RhymeContent {
  title: string;
  lines: string[];
  animation: string;
  audio: any;
  image: any;
}

// Union type for all content types
export type LessonContent =
  | AlphabetContent
  | NumberContent
  | TapContent
  | RhymeContent;

// Lesson interface
export interface Lesson {
  id: string;
  type: LessonType;
  content: LessonContent;
}

// Chapter interface
export interface Chapter {
  id: string;
  title: string;
  ageGroup: AgeGroupId;
  icon: string; // Emoji or image
  color: string;
  backgroundColor: string;
  lessons: Lesson[];
  order: number;
}

// Age group interface
export interface AgeGroup {
  id: AgeGroupId;
  range: string;
  enabled: boolean;
  chapters: Chapter[];
}

// Game interface
export interface GameConfig {
  id: string;
  title: string;
  description: string;
  ageGroup: AgeGroupId;
  icon: string;
  color: string;
  component: 'BubblePopGame' | 'FruitCatcherGame' | 'ColorMatchGame' | 'AnimalSoundGame' | 'ShapeSortGame';
}

// Progress tracking
export interface LessonProgress {
  lessonId: string;
  chapterId: string;
  completed: boolean;
  attempts: number;
  lastPlayedAt: string;
}

export interface ChapterProgress {
  chapterId: string;
  lessonsCompleted: number;
  totalLessons: number;
  timeSpent: number; // in seconds
}

export interface UserProgress {
  ageGroup: AgeGroupId;
  chapters: ChapterProgress[];
  lessons: LessonProgress[];
  totalTimeSpent: number;
  lastUpdated: string;
}

// Parent settings
export interface ParentSettings {
  screenTimeLimit: number; // in minutes (15, 20, or 25)
  audioEnabled: boolean;
  volume: number; // 0.0 to 1.0
  hapticEnabled: boolean;
}
