# Testing Guide - React Native Nice Avatar v2

## Overview

This guide will help you test the new avatar component system with the following categories:
- **Hair**: 33 variants (32 styles + 1 none)
- **Head**: 8 variants with customizable skin tone
- **Eyes**: 6 variants
- **Mouth**: 11 variants
- **Outfit**: 25 variants with customizable accent color
- **Accessories**: 19 variants with optional color customization

## Prerequisites

Before testing, ensure you have:
- Node.js 14+ installed
- Git installed and the repo cloned
- All dependencies installed (see Setup section below)

## Setup

### Step 1: Install Main Package Dependencies

From the project root directory:

```bash
cd /Users/michaelklar/GitHub/Nice\ Avatar/react-native-nice-avatar
yarn install
# or
npm install
```

This will install:
- `react-native-svg` - for SVG rendering
- `react-native-linear-gradient` - for background gradients
- `@react-native-masked-view/masked-view` - for circular masking
- `chroma-js` - for color utilities

### Step 2: Install Example App Dependencies

From the example directory:

```bash
cd example
yarn install
# or
npm install
```

This ensures the example app has all dependencies including:
- `expo` - development framework
- `react-native-svg`
- `react-native-linear-gradient`
- `@react-native-masked-view/masked-view`

### Step 3: Verify Component Files

Check that all SVG components were generated correctly:

```bash
# Check hair components (should have 33 files)
ls -la src/hair/ | wc -l  # Should show 34 (includes . and ..)

# Check head components (should have 8 files)
ls -la src/head/ | wc -l  # Should show 10 (includes . and ..)

# Check eyes components (should have 6 files)
ls -la src/eyes/ | wc -l  # Should show 8 (includes . and ..)

# Check mouth components (should have 11 files)
ls -la src/mouth/ | wc -l  # Should show 13 (includes . and ..)

# Check outfit components (should have 25 files)
ls -la src/outfit/ | wc -l  # Should show 27 (includes . and ..)

# Check accessories components (should have 19 files)
ls -la src/accessories/ | wc -l  # Should show 21 (includes . and ..)
```

## Running the Tests

### Option 1: Run the Example App (Recommended)

```bash
cd example
yarn start
# or
npm start
```

This will start the Expo development server. You can then:
- Press `i` to run on iOS simulator
- Press `a` to run on Android emulator
- Press `w` to run in web browser

The example app will display:
1. **Different Sizes Section**: 4 random avatars at 50px, 120px, 150px, and 150px sizes
2. **Custom Configuration Section**: 1 avatar with fixed configuration (demonstrating customization)
3. **Random Variants Section**: 6 random avatars at 80px size

### Option 2: Run Unit Tests

```bash
cd /Users/michaelklar/GitHub/Nice\ Avatar/react-native-nice-avatar
yarn test
# or
npm test
```

## What to Verify During Testing

### 1. Avatar Rendering
- [ ] Avatars render without errors
- [ ] All avatars display as perfect circles
- [ ] Background gradient is visible
- [ ] Decorative frame (Bg component) appears on top

### 2. Component Layering (Z-Order)
From back to front, you should see:
1. Background gradient
2. Head (skin color visible)
3. Hair (on top of head)
4. Eyes (on top of hair)
5. Mouth (on top of eyes)
6. Outfit (clothing layer)
7. Accessories (optional items on top)
8. Frame (decorative border on top)

### 3. Scaling
- [ ] 50px avatar: Small and proportional
- [ ] 120px avatar: Medium size, still clear
- [ ] 150px avatar: Large, all details visible
- [ ] Components maintain 120% scale inside circular mask

### 4. Color Customization
In the Custom Configuration section, verify:
- [ ] Hair color changes to red (#FF6B6B)
- [ ] Skin tone appears as specified (#F7D7C4 - light peach)
- [ ] Accent color on outfit is gold (#FFD700)
- [ ] No accessories are shown (accessoryStyle="none")

### 5. Random Generation
In the Random Variants section:
- [ ] Each avatar is different from the others
- [ ] Console logs show varied configurations
- [ ] All categories have values assigned

### 6. Specific Category Verification

#### Hair Verification
- [ ] All 33 variants render (check console logs for style01-style32 + none)
- [ ] Color customization works (hairColor prop changes appearance)
- [ ] Both colorizable and fixed-color styles render

#### Head Verification
- [ ] All 8 head variants display (head01-head08)
- [ ] Skin tone changes when specified
- [ ] Head matches with hair and other components

#### Eyes Verification
- [ ] All 6 eye variants are visible:
  - normal
  - angry
  - sad
  - cynic
  - closed
  - thin

#### Mouth Verification
- [ ] All 11 mouth variants are visible:
  - normalSmile1, normalSmile2
  - eat, openMouth, openTooth
  - sad, angry, whistle, hate, nervous
  - mouth11

#### Outfit Verification
- [ ] All 25 outfit styles render (style01-style25)
- [ ] Accent color customization works
- [ ] Outfits layer properly over head and hair

#### Accessories Verification
- [ ] All 19 accessories render correctly
- [ ] 'none' option removes accessories (no visual artifacts)
- [ ] Optional color props (hairColor, accentColor) apply when specified

## Console Output Check

Open the development console (Cmd+Shift+J on web, or Expo logs) and verify:

```javascript
// You should see output like:
Avatar Config 1: {
  headStyle: "head03",
  hairStyle: "style15",
  hairColor: "#8B4513",
  eyeStyle: "normal",
  mouthStyle: "normalSmile1",
  outfitStyle: "style08",
  accentColor: "#FF6B6B",
  accessoryStyle: "beard1",
  skinTone: "#F7D7C4",
  bgGradient: {
    colors: ["#9287FF", "#6BD9E9"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 }
  }
}
```

All properties should be present and valid for each avatar configuration.

## Troubleshooting

### Issue: Module not found errors

**Solution**: Make sure dependencies are installed:
```bash
cd example
yarn install
```

### Issue: Avatars not rendering or showing as blank

**Solution**:
1. Check that all SVG component files exist:
   ```bash
   ls src/hair/ src/head/ src/eyes/ src/mouth/ src/outfit/ src/accessories/
   ```
2. Check console for specific error messages
3. Verify react-native-svg is installed in example/package.json

### Issue: Colors not applying

**Solution**:
1. Verify that Hair, Head, and Outfit components receive color props
2. Check that the color format is valid (hex color strings like #FF6B6B)
3. Ensure the SVG components have `fill={color}` or `stroke={color}` placeholders

### Issue: Circular mask not working

**Solution**:
1. Verify `@react-native-masked-view/masked-view` is installed
2. Check that MaskedView component is imported in src/index.tsx
3. Ensure borderRadius is set to size/2 for circular shape

### Issue: Gradient background not visible

**Solution**:
1. Verify `react-native-linear-gradient` is installed
2. Check that LinearGradient has proper colors and start/end positions
3. Ensure it's positioned absolutely behind other components

## Performance Testing

### Test Avatar Generation Speed

Add this to example App.tsx to measure generation time:

```typescript
console.time('Avatar Generation');
const config = genConfig();
console.timeEnd('Avatar Generation');
```

Expected: < 10ms per avatar generation

### Test Rendering Performance

- [ ] Scroll through multiple avatars smoothly
- [ ] No stuttering or frame drops when rendering 6+ avatars
- [ ] Memory usage stable (check in browser DevTools or Android profiler)

## Next Steps After Testing

1. **If all tests pass**:
   - Build the library: `yarn prepare`
   - Run linting: `yarn lint`
   - Commit changes to feature branch

2. **If issues found**:
   - Check the specific category component (e.g., src/hair/index.tsx)
   - Verify the SVG component files exist
   - Check console for detailed error messages
   - Review the TESTING_GUIDE.md troubleshooting section

## Testing Checklist

- [ ] Dependencies installed successfully
- [ ] Example app runs without errors
- [ ] Avatars render in all sizes (50px, 120px, 150px)
- [ ] Circular masking works correctly
- [ ] All 6 categories have components visible
- [ ] Hair color customization works
- [ ] Skin tone customization works
- [ ] Accent color customization works
- [ ] Random generation produces varied avatars
- [ ] Console logs show proper configurations
- [ ] No performance issues (smooth rendering)
- [ ] All 110 SVG components loaded correctly

## Additional Resources

- [React Native SVG Documentation](https://github.com/react-native-svg/react-native-svg)
- [React Native Linear Gradient](https://github.com/react-native-linear-gradient/react-native-linear-gradient)
- [Masked View Documentation](https://github.com/react-native-masked-view/react-native-masked-view)
