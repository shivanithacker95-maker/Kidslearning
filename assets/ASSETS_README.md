# Assets Guide

This folder contains all media assets for the Kids Learning app.

## Folder Structure

```
assets/
├── images/              # All image assets
│   ├── mascot/          # App mascot images
│   ├── alphabet/        # Letter-related images (apple, ball, cat, etc.)
│   ├── numbers/         # Number images (1 apple, 2 mangoes, etc.)
│   ├── fruits/          # Fruit images
│   ├── colors/          # Color-related objects
│   ├── animals/         # Animal images
│   ├── birds/           # Bird images
│   ├── food/            # Food item images
│   ├── vehicles/        # Vehicle images
│   ├── vegetables/      # Vegetable images
│   ├── bodyparts/       # Body part images
│   ├── rhymes/          # Rhyme-related images
│   └── shapes/          # Shape images
├── audio/               # All audio files
│   ├── letters/         # Letter sound files
│   ├── numbers/         # Number pronunciations
│   ├── words/           # Word pronunciations
│   ├── rhymes/          # Rhyme audio files
│   ├── encouragement/   # Positive feedback sounds
│   └── sounds/          # Sound effects (animal sounds, vehicle sounds)
└── fonts/               # Custom fonts (if any)
```

## Image Guidelines

### Format
- **Preferred**: PNG with transparency
- **Alternative**: JPG for photos without transparency
- **Avoid**: GIF, WebP, or other formats

### Size
- **Minimum**: 512x512px
- **Recommended**: 1024x1024px
- **Maximum**: 2048x2048px (to keep app size reasonable)

### Naming Convention
- Use lowercase with hyphens: `red-apple.png`
- Be descriptive: `one-apple.png`, `two-mangoes.png`
- Avoid spaces and special characters

### Quality
- High resolution for clarity on all devices
- Bright, colorful, child-friendly images
- Simple, clear subjects (not too busy)
- Appropriate for age 2-3 (no scary or complex images)

## Audio Guidelines

### Format
- **Required**: MP3
- **Bitrate**: 128kbps or higher
- **Sample Rate**: 44.1kHz

### Duration
- **Words**: 1-2 seconds
- **Phrases**: 2-4 seconds
- **Rhymes**: 10-30 seconds
- **Sound effects**: 0.5-2 seconds

### Naming Convention
- Word audio: `[word].mp3` (e.g., `apple.mp3`)
- Number audio: `[number].mp3` (e.g., `one.mp3`, `two.mp3`)
- Rhyme audio: `[rhyme-title].mp3` (e.g., `one-sun.mp3`)
- Sound effects: `[animal/vehicle]-sound.mp3` (e.g., `dog-bark.mp3`)

### Quality
- Clear pronunciation (native speaker preferred)
- Friendly, child-appropriate voice
- No background music or noise
- Consistent volume across all files
- Slow, clear speech for young children

## Required Assets

### Priority 1 - Core Learning
1. **Alphabet** (5 items for demo): apple, ball, cat, dog, elephant
2. **Numbers** (5 items): 1 apple, 2 mangoes, 3 fish, 4 balloons, 5 stars
3. **Basic Fruits** (10 items): apple, banana, orange, grapes, strawberry, watermelon, mango, pineapple, cherry, peach
4. **Colors** (7 items): red, blue, yellow, green, orange, purple, pink

### Priority 2 - Animals & Birds
5. **Animals** (8 items): dog, cat, cow, elephant, lion, monkey, bear, rabbit
6. **Birds** (6 items): parrot, peacock, sparrow, crow, duck, owl

### Priority 3 - Food & Vehicles
7. **Food Items** (6 items): milk, eggs, bread, rice, cheese, butter
8. **Vehicles** (6 items): train, car, bike, boat, airplane, bus
9. **Vegetables** (6 items): carrot, tomato, potato, broccoli, cucumber, peas

### Priority 4 - Body & Shapes
10. **Body Parts** (6 items): eyes, ears, nose, mouth, hands, legs
11. **Shapes** (3 items): circle, triangle, square

### Priority 5 - Rhymes
12. **Rhyme Images**: Simple animations or static images for each rhyme

## Placeholder Assets

Currently, all asset references in the code are set to `null` as placeholders.

To add real assets:
1. Place the asset file in the appropriate folder
2. Open the relevant chapter file in `src/data/chapters/`
3. Replace `null` with `require('../../assets/[path]/[filename]')`

Example:
```typescript
// Before
image: null,
audio: null,

// After
image: require('../../assets/images/fruits/apple.png'),
audio: require('../../assets/audio/words/apple.mp3'),
```

## Icon Assets

The app also needs these icon assets:
- `icon.png` (1024x1024px) - App icon
- `splash.png` (1242x2436px) - Splash screen
- `adaptive-icon.png` (1024x1024px) - Android adaptive icon
- `favicon.png` (48x48px) - Web favicon

## Sound Effects Needed

### Animal Sounds
- dog-bark.mp3
- cat-meow.mp3
- cow-moo.mp3
- elephant-trumpet.mp3
- lion-roar.mp3
- monkey-chatter.mp3
- bear-growl.mp3

### Bird Sounds
- parrot-squawk.mp3
- crow-caw.mp3
- duck-quack.mp3
- owl-hoot.mp3

### Vehicle Sounds
- car-horn.mp3
- train-whistle.mp3
- bike-bell.mp3
- airplane-engine.mp3

### Encouragement Sounds
- great-job.mp3
- well-done.mp3
- amazing.mp3
- wonderful.mp3

## Asset Sources

### Free Resources
- **Images**: Unsplash, Pixabay, Pexels (check licenses)
- **Icons**: Flaticon, Icons8, Noun Project
- **Audio**: Freesound, BBC Sound Effects, YouTube Audio Library

### Paid Resources
- **Images**: Shutterstock, Adobe Stock, Getty Images
- **Audio**: AudioJungle, Pond5, Premium Beat

### Custom Creation
- **Images**: Canva, Adobe Illustrator, Procreate
- **Audio**: Record with Audacity, Adobe Audition, or hire voice actor

## Copyright & Licensing

Ensure all assets are:
- Royalty-free or properly licensed
- Appropriate for commercial use (if publishing)
- Child-appropriate and educational

## Notes

- Start with Priority 1 assets to get the core app working
- Use consistent art style across all images
- Use the same voice for all audio to maintain consistency
- Test assets on device to ensure they look/sound good
- Keep total app size under 100MB if possible
