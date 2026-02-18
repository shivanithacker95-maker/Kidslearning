import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';

class AudioService {
  private sounds: Map<string, Audio.Sound> = new Map();
  private volume: number = 0.8;
  private enabled: boolean = true;

  async playSound(audio: any, loop: boolean = false): Promise<void> {
    if (!this.enabled || !audio) return;

    try {
      const { sound } = await Audio.Sound.createAsync(audio, {
        shouldPlay: true,
        volume: this.volume,
        isLooping: loop,
      });

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish && !loop) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  }

  async preloadSound(id: string, audio: any): Promise<void> {
    try {
      const { sound } = await Audio.Sound.createAsync(audio);
      this.sounds.set(id, sound);
    } catch (error) {
      console.error('Error preloading sound:', error);
    }
  }

  async playPreloadedSound(id: string, loop: boolean = false): Promise<void> {
    if (!this.enabled) return;

    const sound = this.sounds.get(id);
    if (sound) {
      try {
        await sound.setIsLoopingAsync(loop);
        await sound.setVolumeAsync(this.volume);
        await sound.replayAsync();
      } catch (error) {
        console.error('Error playing preloaded sound:', error);
      }
    }
  }

  async stopSound(id: string): Promise<void> {
    const sound = this.sounds.get(id);
    if (sound) {
      try {
        await sound.stopAsync();
      } catch (error) {
        console.error('Error stopping sound:', error);
      }
    }
  }

  async stopAllSounds(): Promise<void> {
    for (const sound of this.sounds.values()) {
      try {
        await sound.stopAsync();
      } catch (error) {
        console.error('Error stopping sound:', error);
      }
    }
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stopAllSounds();
    }
  }

  async cleanup(): Promise<void> {
    for (const sound of this.sounds.values()) {
      try {
        await sound.unloadAsync();
      } catch (error) {
        console.error('Error unloading sound:', error);
      }
    }
    this.sounds.clear();
  }

  async speak(text: string): Promise<void> {
    if (!this.enabled) return;

    try {
      await Speech.speak(text, {
        language: 'en-US',
        pitch: 1.0,
        rate: 0.75, // Slightly slower for kids
        volume: this.volume,
      });
    } catch (error) {
      console.error('Error speaking text:', error);
    }
  }

  stopSpeaking(): void {
    Speech.stop();
  }
}

export const audioService = new AudioService();
