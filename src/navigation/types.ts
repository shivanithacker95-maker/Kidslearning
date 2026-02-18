import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  Splash: undefined;
  ParentGate: {
    nextScreen: keyof RootStackParamList;
    params?: any;
  };
  AgeSelection: undefined;
  KidsDashboard: undefined;
  ChapterLessons: {
    chapterId: string;
  };
  LessonPlayer: {
    chapterId: string;
    lessonIndex: number;
  };
  GamesMenu: undefined;
  GamePlayer: {
    gameId: string;
  };
  ParentDashboard: undefined;
};

// Navigation prop types for each screen
export type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;
export type ParentGateNavigationProp = StackNavigationProp<RootStackParamList, 'ParentGate'>;
export type AgeSelectionNavigationProp = StackNavigationProp<RootStackParamList, 'AgeSelection'>;
export type KidsDashboardNavigationProp = StackNavigationProp<RootStackParamList, 'KidsDashboard'>;
export type ChapterLessonsNavigationProp = StackNavigationProp<RootStackParamList, 'ChapterLessons'>;
export type LessonPlayerNavigationProp = StackNavigationProp<RootStackParamList, 'LessonPlayer'>;
export type GamesMenuNavigationProp = StackNavigationProp<RootStackParamList, 'GamesMenu'>;
export type GamePlayerNavigationProp = StackNavigationProp<RootStackParamList, 'GamePlayer'>;
export type ParentDashboardNavigationProp = StackNavigationProp<RootStackParamList, 'ParentDashboard'>;

// Route prop types for each screen
export type ParentGateRouteProp = RouteProp<RootStackParamList, 'ParentGate'>;
export type ChapterLessonsRouteProp = RouteProp<RootStackParamList, 'ChapterLessons'>;
export type LessonPlayerRouteProp = RouteProp<RootStackParamList, 'LessonPlayer'>;
export type GamePlayerRouteProp = RouteProp<RootStackParamList, 'GamePlayer'>;
