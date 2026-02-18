import { AppState, AppStateStatus } from 'react-native';
import { storageService } from './storageService';

type ScreenTimeCallback = (remainingSeconds: number) => void;
type TimeUpCallback = () => void;

class ScreenTimeService {
  private startTime: number = 0;
  private elapsedSeconds: number = 0;
  private limitMinutes: number = 20;
  private isRunning: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;
  private appStateSubscription: any = null;
  private onTickCallback: ScreenTimeCallback | null = null;
  private onTimeUpCallback: TimeUpCallback | null = null;

  initialize(limitMinutes: number): void {
    this.limitMinutes = limitMinutes;
    this.loadTodayScreenTime();
    this.setupAppStateListener();
  }

  private async loadTodayScreenTime(): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    this.elapsedSeconds = (await storageService.getDailyScreenTime(today)) * 60;
  }

  private async saveTodayScreenTime(): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    const minutes = Math.floor(this.elapsedSeconds / 60);
    await storageService.saveDailyScreenTime(today, minutes);
  }

  private setupAppStateListener(): void {
    this.appStateSubscription = AppState.addEventListener(
      'change',
      this.handleAppStateChange
    );
  }

  private handleAppStateChange = (nextAppState: AppStateStatus): void => {
    if (nextAppState === 'active') {
      // App came to foreground
      if (this.isRunning) {
        this.start();
      }
    } else {
      // App went to background
      this.pause();
    }
  };

  start(): void {
    if (this.isRunning) return;

    this.isRunning = true;
    this.startTime = Date.now() - (this.elapsedSeconds * 1000);

    this.intervalId = setInterval(() => {
      this.elapsedSeconds = Math.floor((Date.now() - this.startTime) / 1000);
      const remainingSeconds = this.getRemainingSeconds();

      if (this.onTickCallback) {
        this.onTickCallback(remainingSeconds);
      }

      if (remainingSeconds <= 0) {
        this.stop();
        if (this.onTimeUpCallback) {
          this.onTimeUpCallback();
        }
      }

      // Save every minute
      if (this.elapsedSeconds % 60 === 0) {
        this.saveTodayScreenTime();
      }
    }, 1000);
  }

  pause(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.saveTodayScreenTime();
  }

  stop(): void {
    this.pause();
    this.isRunning = false;
  }

  reset(): void {
    this.stop();
    this.elapsedSeconds = 0;
    this.saveTodayScreenTime();
  }

  getRemainingSeconds(): number {
    const limitSeconds = this.limitMinutes * 60;
    return Math.max(0, limitSeconds - this.elapsedSeconds);
  }

  getRemainingMinutes(): number {
    return Math.ceil(this.getRemainingSeconds() / 60);
  }

  getElapsedSeconds(): number {
    return this.elapsedSeconds;
  }

  getElapsedMinutes(): number {
    return Math.floor(this.elapsedSeconds / 60);
  }

  isTimeUp(): boolean {
    return this.getRemainingSeconds() <= 0;
  }

  setLimit(minutes: number): void {
    this.limitMinutes = minutes;
  }

  onTick(callback: ScreenTimeCallback): void {
    this.onTickCallback = callback;
  }

  onTimeUp(callback: TimeUpCallback): void {
    this.onTimeUpCallback = callback;
  }

  cleanup(): void {
    this.stop();
    if (this.appStateSubscription) {
      this.appStateSubscription.remove();
    }
  }
}

export const screenTimeService = new ScreenTimeService();
