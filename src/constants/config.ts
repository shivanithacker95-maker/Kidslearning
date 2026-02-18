export const config = {
  // Screen time limits (in minutes)
  screenTimeLimits: [15, 20, 25],
  defaultScreenTimeLimit: 20,

  // Audio settings
  defaultVolume: 0.8,
  audioEnabled: true,

  // Haptic feedback
  hapticEnabled: true,

  // Splash screen duration (in ms)
  splashDuration: 2000,

  // Parent gate
  parentGate: {
    enabled: true,
    timeout: 30000, // 30 seconds to answer
  },

  // Encouragement phrases (for games)
  encouragementPhrases: [
    'Great job!',
    'Well done!',
    'You did it!',
    'Amazing!',
    'Fantastic!',
    'Wonderful!',
    'Keep going!',
    'You are doing great!',
  ],

  // Animation settings
  animations: {
    enableAnimations: true,
    reducedMotion: false,
  },

  // Storage keys
  storageKeys: {
    selectedAgeGroup: '@kidslearning/age_group',
    userProgress: '@kidslearning/progress',
    parentSettings: '@kidslearning/parent_settings',
    screenTimeDaily: '@kidslearning/screen_time_',
    firstLaunch: '@kidslearning/first_launch',
  },

  // App info
  app: {
    name: 'Kids Learning',
    version: '1.0.0',
  },
};
