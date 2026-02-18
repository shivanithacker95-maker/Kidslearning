import { useState, useEffect } from 'react';
import { screenTimeService } from '../services/screenTimeService';

export const useScreenTime = (limitMinutes: number) => {
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isTimeUp, setIsTimeUp] = useState(false);

  useEffect(() => {
    screenTimeService.initialize(limitMinutes);
    setRemainingSeconds(screenTimeService.getRemainingSeconds());

    screenTimeService.onTick((seconds) => {
      setRemainingSeconds(seconds);
    });

    screenTimeService.onTimeUp(() => {
      setIsTimeUp(true);
    });

    screenTimeService.start();

    return () => {
      screenTimeService.cleanup();
    };
  }, [limitMinutes]);

  const resetTimer = () => {
    screenTimeService.reset();
    setRemainingSeconds(limitMinutes * 60);
    setIsTimeUp(false);
    screenTimeService.start();
  };

  const getRemainingMinutes = () => {
    return Math.ceil(remainingSeconds / 60);
  };

  return {
    remainingSeconds,
    remainingMinutes: getRemainingMinutes(),
    isTimeUp,
    resetTimer,
  };
};
