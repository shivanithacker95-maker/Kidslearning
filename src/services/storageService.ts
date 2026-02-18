import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from '../constants/config';
import { UserProgress, ParentSettings, AgeGroupId } from '../data/types';

class StorageService {
  // Age Group
  async saveSelectedAgeGroup(ageGroup: AgeGroupId): Promise<void> {
    try {
      await AsyncStorage.setItem(config.storageKeys.selectedAgeGroup, ageGroup);
    } catch (error) {
      console.error('Error saving age group:', error);
    }
  }

  async getSelectedAgeGroup(): Promise<AgeGroupId | null> {
    try {
      const ageGroup = await AsyncStorage.getItem(config.storageKeys.selectedAgeGroup);
      return ageGroup as AgeGroupId | null;
    } catch (error) {
      console.error('Error loading age group:', error);
      return null;
    }
  }

  // User Progress
  async saveProgress(progress: UserProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(
        config.storageKeys.userProgress,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  }

  async getProgress(): Promise<UserProgress | null> {
    try {
      const data = await AsyncStorage.getItem(config.storageKeys.userProgress);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading progress:', error);
      return null;
    }
  }

  // Parent Settings
  async saveParentSettings(settings: ParentSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(
        config.storageKeys.parentSettings,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.error('Error saving parent settings:', error);
    }
  }

  async getParentSettings(): Promise<ParentSettings | null> {
    try {
      const data = await AsyncStorage.getItem(config.storageKeys.parentSettings);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading parent settings:', error);
      return null;
    }
  }

  // Screen Time (daily)
  async saveDailyScreenTime(date: string, minutes: number): Promise<void> {
    try {
      const key = `${config.storageKeys.screenTimeDaily}${date}`;
      await AsyncStorage.setItem(key, minutes.toString());
    } catch (error) {
      console.error('Error saving screen time:', error);
    }
  }

  async getDailyScreenTime(date: string): Promise<number> {
    try {
      const key = `${config.storageKeys.screenTimeDaily}${date}`;
      const data = await AsyncStorage.getItem(key);
      return data ? parseInt(data, 10) : 0;
    } catch (error) {
      console.error('Error loading screen time:', error);
      return 0;
    }
  }

  // First Launch
  async isFirstLaunch(): Promise<boolean> {
    try {
      const hasLaunched = await AsyncStorage.getItem(config.storageKeys.firstLaunch);
      if (hasLaunched === null) {
        await AsyncStorage.setItem(config.storageKeys.firstLaunch, 'false');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error checking first launch:', error);
      return true;
    }
  }

  // Reset all data
  async resetAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        config.storageKeys.userProgress,
        config.storageKeys.selectedAgeGroup,
      ]);
    } catch (error) {
      console.error('Error resetting data:', error);
    }
  }

  // Clear all data (including settings)
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing all data:', error);
    }
  }
}

export const storageService = new StorageService();
