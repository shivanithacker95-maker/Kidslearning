# Kids Learning App (Age 2-3)

A React Native learning app for toddlers built with Expo and TypeScript.

## Features

- 16 learning chapters (Alphabet, Numbers, Fruits, Colors, Animals, Birds, Food, Vehicles, Vegetables, Body Parts, 5 Rhyme chapters, Shapes)
- 5 interactive games with no scoring or fail states
- Parent dashboard with screen time controls
- Parent gate protection
- Offline-first architecture
- Voice guidance (audio support)
- Soft animations designed for toddlers
- Cross-platform (Android & iOS)

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android development) or Xcode (for iOS development on Mac)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on Android:
```bash
npm run android
```

4. Run on iOS (Mac only):
```bash
npm run ios
```

## Project Structure

```
KidsLearning/
├── src/
│   ├── components/          # Reusable components
│   │   ├── common/          # BigButton, ChapterCard, etc.
│   │   ├── lessons/         # Lesson view components
│   │   └── games/           # Game components
│   ├── screens/             # App screens
│   ├── navigation/          # Navigation setup
│   ├── data/                # Chapter data and types
│   │   └── chapters/        # 16 chapter data files
│   ├── services/            # Audio, storage, screen time services
│   ├── hooks/               # Custom React hooks
│   ├── constants/           # Theme and config
│   └── types/               # TypeScript types
├── assets/                  # Images, audio, fonts
├── App.tsx                  # Root component
└── package.json
```

## Adding Content

### Adding a New Lesson to an Existing Chapter

1. Open the chapter file in [src/data/chapters/](src/data/chapters/)
2. Add a new lesson object to the `lessons` array
3. Place the image in [assets/images/[category]/](assets/images/)
4. Place the audio in [assets/audio/[category]/](assets/audio/)
5. Update the lesson content to use `require()`:
   ```typescript
   {
     id: 'fruit-kiwi',
     type: 'tap-to-learn',
     content: {
       id: 'kiwi',
       name: 'Kiwi',
       image: require('../../assets/images/fruits/kiwi.png'),
       audio: require('../../assets/audio/words/kiwi.mp3'),
       animation: 'bounce',
     },
   }
   ```

### Adding a New Chapter

1. Create a new file in [src/data/chapters/](src/data/chapters/)
2. Define lessons array following existing patterns
3. Export the chapter from [src/data/chapters/index.ts](src/data/chapters/index.ts)
4. Add the chapter to the age group in [src/data/ageGroups.ts](src/data/ageGroups.ts)
5. Add assets to appropriate folders

### Adding Assets

#### Images
- Place images in [assets/images/[category]/](assets/images/)
- Use PNG format with transparency
- Recommended size: 512x512px minimum
- Use descriptive names (e.g., `apple.png`, `red-ball.png`)

#### Audio
- Place audio files in [assets/audio/[category]/](assets/audio/)
- Use MP3 format for best compatibility
- Keep files short (1-3 seconds for words, up to 30 seconds for rhymes)
- Naming convention: `[word].mp3` (e.g., `apple.mp3`, `one.mp3`)

### Adding a New Age Group (e.g., 3-4 years)

1. In [src/data/ageGroups.ts](src/data/ageGroups.ts), set `enabled: true` for the age group
2. Create chapters for that age group in [src/data/chapters/](src/data/chapters/)
3. If needed, add new lesson types in [src/data/types.ts](src/data/types.ts)
4. Create new lesson view components if needed in [src/components/lessons/](src/components/lessons/)

### Adding a New Game

1. Create game component in [src/components/games/](src/components/games/)
2. Add game config to [src/data/games.ts](src/data/games.ts)
3. Update [src/screens/GamePlayerScreen.tsx](src/screens/GamePlayerScreen.tsx) to handle the new game type

## Parent Dashboard

Access via the settings icon on the Kids Dashboard (requires parent gate).

Features:
- Screen time control (15/20/25 minutes)
- Audio settings
- Reset progress

## Architecture

### Data-Driven Design
- All content is separated from code in `src/data/` files
- Adding new lessons requires no code changes
- Chapter data defines structure, components handle rendering

### Type Safety
- Full TypeScript implementation
- Strong typing for all data structures
- Type-safe navigation

### Offline-First
- All assets are bundled with the app
- No network required
- Progress saved locally with AsyncStorage

### Cross-Platform
- Uses only cross-platform libraries
- No Android or iOS-specific code
- Tested for both platforms

## Development

### Running Tests
```bash
npm test
```

### Building for Production

#### Android APK
```bash
eas build --platform android --profile production
```

#### iOS (requires Mac + Apple Developer account)
```bash
eas build --platform ios --profile production
```

## Customization

### Theme
Edit [src/constants/theme.ts](src/constants/theme.ts) to change colors, sizes, and fonts.

### Screen Time Limits
Edit [src/constants/config.ts](src/constants/config.ts) to change available time limits.

### Encouragement Phrases
Edit [src/constants/config.ts](src/constants/config.ts) to add or modify encouragement phrases for games.

## Troubleshooting

### Audio not playing
- Ensure audio files are in MP3 format
- Check that `expo-av` is properly installed
- Verify audio files are correctly imported with `require()`

### Images not showing
- Verify image paths are correct
- Ensure images are in PNG or JPG format
- Check that images are imported with `require()`

### App crashes on startup
- Run `npm install` to ensure all dependencies are installed
- Clear Metro cache: `expo start -c`
- Reset the app data in device settings

## License

Private - All rights reserved

## Support

For questions or issues, please contact the development team.
