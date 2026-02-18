import { useState } from 'react';
import { audioService } from '../services/audioService';

export const useAudio = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playSound = async (audio: any, loop: boolean = false) => {
    setIsPlaying(true);
    await audioService.playSound(audio, loop);
    if (!loop) {
      setTimeout(() => setIsPlaying(false), 1000);
    }
  };

  const stopAll = async () => {
    await audioService.stopAllSounds();
    setIsPlaying(false);
  };

  const speak = async (text: string) => {
    setIsPlaying(true);
    await audioService.speak(text);
    setTimeout(() => setIsPlaying(false), text.length * 100); // Approximate duration
  };

  return {
    playSound,
    stopAll,
    speak,
    isPlaying,
  };
};
