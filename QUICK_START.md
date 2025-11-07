# Quick Start - Testing React Native Nice Avatar v2

## TL;DR - Get Started in 2 Minutes

### 1. Validate Components (30 seconds)

```bash
cd /Users/michaelklar/GitHub/Nice\ Avatar/react-native-nice-avatar
node validate-components.js
```

**Expected output**: `✨ All validations passed! Ready for testing.`

### 2. Start the Example App

```bash
cd example
npm start
# or: yarn start
```

Then press one of:
- `i` - Run on iOS simulator
- `a` - Run on Android emulator
- `w` - Run in web browser

## What You'll See

The example app demonstrates:

1. **Different Sizes** (50px, 120px, 150px, 150px)
   - Shows avatars scale properly
   - Verify circular masking works at all sizes

2. **Custom Configuration**
   - A single avatar with fixed options:
     - Head: head01
     - Hair: style01 (red color #FF6B6B)
     - Eyes: normal
     - Mouth: normalSmile1
     - Outfit: style01 (gold accent #FFD700)
     - No accessories
   - Verify colors apply correctly

3. **Random Variants** (6 avatars)
   - Shows variety in random generation
   - Check console logs for configuration details
   - Every refresh generates different avatars

## Verification Checklist

After running the app, verify:

- [ ] **Rendering**: All avatars display without errors
- [ ] **Circular Shape**: Avatars are perfect circles
- [ ] **Gradient**: Background gradient visible
- [ ] **Frame**: Decorative border visible on top
- [ ] **Layering**: Head → Hair → Eyes → Mouth → Outfit → Accessories → Frame
- [ ] **Colors**:
  - Hair appears red in custom section
  - Outfit has gold accent in custom section
  - Skin tone visible as light peach
- [ ] **Variety**: Random variants all look different
- [ ] **Sizes**: 50px, 120px, 150px all render clearly

## Console Logs

Open dev tools (F12 or Cmd+Option+I) and check the console. You should see:

```javascript
Avatar Config 1: {
  headStyle: "head03",
  hairStyle: "style15",
  hairColor: "#8B4513",
  eyeStyle: "angry",
  mouthStyle: "openMouth",
  outfitStyle: "style12",
  accentColor: "#FF6B6B",
  accessoryStyle: "beard1",
  skinTone: "#F7D7C4",
  bgGradient: {
    colors: ["#9287FF", "#6BD9E9"],
    start: {x: 0, y: 0},
    end: {x: 1, y: 1}
  }
}
// ... plus Config 2, 3, 4 ...
```

All properties should be present and have valid values.

## Component Statistics

- **Hair**: 33 variants (32 styles + 1 none)
- **Head**: 8 variants
- **Eyes**: 6 variants
- **Mouth**: 11 variants
- **Outfit**: 25 variants
- **Accessories**: 19 variants
- **Total SVG Components**: 102
- **Color Palettes**:
  - 10 hair colors
  - 5 skin tones
  - 9 accent colors

## Troubleshooting

### "Module not found" error
```bash
cd example
npm install --ignore-scripts
```

### Avatars show as blank
- Check browser console for errors (F12)
- Verify all 102 component files exist: `ls -la src/*/`
- Clear metro cache: `npm start -- --reset-cache`

### Colors not applying
- Verify custom config section shows red hair and gold outfit
- Check that component receives color props correctly
- Colors are hex format: `#RRGGBB` (e.g., `#FF6B6B`)

### Circular mask not working
- Check that avatars are clipped into circles
- If showing as squares, `@react-native-masked-view/masked-view` may not be installed
- Run: `npm install --ignore-scripts` in example directory

## Project Structure

```
src/
├── index.tsx              # Main Avatar component
├── types.ts               # TypeScript interfaces
├── utils.ts               # genConfig() function
├── constants/
│   └── colors.ts          # Color palettes
├── bg/                    # Decorative frame
├── hair/                  # 33 hair components + router
├── head/                  # 8 head components + router
├── eyes/                  # 6 eye components + router
├── mouth/                 # 11 mouth components + router
├── outfit/                # 25 outfit components + router
└── accessories/           # 19 accessory components + router

example/
├── src/
│   └── App.tsx            # Test app with multiple avatars
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## Next Steps

### If all tests pass:
1. Review TESTING_GUIDE.md for detailed verification
2. Build library: `npm run prepare`
3. Run linting: `npm run lint`
4. Commit changes

### If issues found:
1. Check specific category router (e.g., src/hair/index.tsx)
2. Verify SVG component file exists (e.g., src/hair/style01.tsx)
3. Check console for detailed error messages
4. Review TESTING_GUIDE.md troubleshooting section

## Commands Reference

```bash
# Navigate to project root
cd /Users/michaelklar/GitHub/Nice\ Avatar/react-native-nice-avatar

# Validate all components are properly generated
node validate-components.js

# Install dependencies (main package)
npm install --ignore-scripts

# Navigate to example app
cd example

# Install dependencies (example app)
npm install --ignore-scripts

# Start development server
npm start

# Run with specific platform
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser

# TypeScript type checking
npm run typescript

# Linting
npm run lint
npm run lint-fix

# Tests
npm test
```

## Documentation

- [TESTING_GUIDE.md](./TESTING_GUIDE.md) - Comprehensive testing guide
- [README.md](./README.md) - Library documentation
- [CHANGELOG.md](./CHANGELOG.md) - Version history

---

**Questions?** Check the TESTING_GUIDE.md for detailed information on each category and verification steps.
