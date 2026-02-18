import { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { UserProgress, LessonProgress, ChapterProgress, AgeGroupId } from '../data/types';

export const useProgress = (ageGroup: AgeGroupId) => {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    setLoading(true);
    const savedProgress = await storageService.getProgress();
    if (savedProgress && savedProgress.ageGroup === ageGroup) {
      setProgress(savedProgress);
    } else {
      // Initialize new progress
      const newProgress: UserProgress = {
        ageGroup,
        chapters: [],
        lessons: [],
        totalTimeSpent: 0,
        lastUpdated: new Date().toISOString(),
      };
      setProgress(newProgress);
      await storageService.saveProgress(newProgress);
    }
    setLoading(false);
  };

  const markLessonCompleted = async (chapterId: string, lessonId: string) => {
    if (!progress) return;

    const existingLesson = progress.lessons.find(l => l.lessonId === lessonId);
    if (existingLesson) {
      existingLesson.completed = true;
      existingLesson.attempts += 1;
      existingLesson.lastPlayedAt = new Date().toISOString();
    } else {
      const newLessonProgress: LessonProgress = {
        lessonId,
        chapterId,
        completed: true,
        attempts: 1,
        lastPlayedAt: new Date().toISOString(),
      };
      progress.lessons.push(newLessonProgress);
    }

    progress.lastUpdated = new Date().toISOString();
    setProgress({ ...progress });
    await storageService.saveProgress(progress);
  };

  const updateChapterProgress = async (chapterId: string, timeSpent: number) => {
    if (!progress) return;

    const existingChapter = progress.chapters.find(c => c.chapterId === chapterId);
    if (existingChapter) {
      existingChapter.timeSpent += timeSpent;
    } else {
      const newChapterProgress: ChapterProgress = {
        chapterId,
        lessonsCompleted: 0,
        totalLessons: 0,
        timeSpent,
      };
      progress.chapters.push(newChapterProgress);
    }

    progress.totalTimeSpent += timeSpent;
    progress.lastUpdated = new Date().toISOString();
    setProgress({ ...progress });
    await storageService.saveProgress(progress);
  };

  const getChapterProgress = (chapterId: string): ChapterProgress | undefined => {
    return progress?.chapters.find(c => c.chapterId === chapterId);
  };

  const isLessonCompleted = (lessonId: string): boolean => {
    return progress?.lessons.some(l => l.lessonId === lessonId && l.completed) || false;
  };

  const resetProgress = async () => {
    await storageService.resetAllData();
    await loadProgress();
  };

  return {
    progress,
    loading,
    markLessonCompleted,
    updateChapterProgress,
    getChapterProgress,
    isLessonCompleted,
    resetProgress,
  };
};
