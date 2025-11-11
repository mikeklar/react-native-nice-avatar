# react-native-nice-avatar

[![Version](http://img.shields.io/npm/v/@zamplyy/react-native-nice-avatar.svg)](https://www.npmjs.org/package/@zamplyy/react-native-nice-avatar)
[![npm download][download-image]][download-url]

[download-image]: https://img.shields.io/npm/dm/@zamplyy/react-native-nice-avatar.svg?style=flat-square
[download-url]: https://npmjs.org/package/@zamplyy/react-native-nice-avatar

<div align="center">
        <img src="https://user-images.githubusercontent.com/5305874/131275587-a6f44325-cb18-4a1c-8a1c-785942e751e7.png" 
             width="600" alt="imagewall" />
</div>

React Nice avatars but for React Native 📱

With 102+ customizable SVG avatar components, you can create unique avatars by combining different head styles, hair styles, eye expressions, mouth shapes, outfits, and accessories.

## Features

- **102+ SVG Components**: 8 heads, 32 hair styles, 9 eyes, 11 mouths, 25 outfits, 18+ accessories
- **Full Customization**: Control colors for hair, skin tone, and outfit accents
- **No Native Dependencies**: Pure SVG rendering with react-native-svg
- **TypeScript Support**: Complete type definitions included
- **Web Compatible**: Works with react-native-web for browser rendering

## Credits

This package is basically a fork from [react-nice-avatar](https://github.com/dapilab/react-nice-avatar), but intended for React Native.

## Installation

```sh
npm install @zamplyy/react-native-nice-avatar
```

or

(recommended)

```sh
yarn add @zamplyy/react-native-nice-avatar
```

## Usage

1. Import the component.
   ```js
   import Avatar, { genConfig } from '@zamplyy/react-native-nice-avatar';
   ```
2. Generate a random configuration, save it so that you can always rendering a same avatar with the configuration.

   ```js
   const config = genConfig(AvatarConfig?)
   ```

   `tip`: AvatarConfig is an Object, please check the **Options** below for what attributes can be passed in

3. Render the component with specific width / height and configuration.

   ```jsx
   <Avatar style={{ width: 50, height: 50 }} {...config} />
   ```

   or

   ```jsx
   <Avatar size={50} {...config} />
   ```

4. Customize specific attributes (optional):

   ```jsx
   <Avatar
     size={100}
     headStyle="head01"
     hairStyle="style01"
     hairColor="#FF6B6B"
     skinTone="#F7D7C4"
     eyeStyle="normal"
     mouthStyle="normalSmile1"
     outfitStyle="style01"
     accentColor="#FFD700"
   />
   ```

## Options

The options can be passed into genConfig or as React props

| key                | type      | default     | accept                                                                                     | tips                      |
| ------------------ | --------- | ----------- | ------------------------------------------------------------------------------------------ | ------------------------- |
| `style`            | ViewStyle |             |                                                                                            | Only for React Props      |
| `size`             | number    |             |                                                                                            | Only for React Props      |
| `headStyle`        | string    | random      | head01, head02, ..., head08                                                               |                           |
| `hairStyle`        | string    | random      | style01, style02, ..., style32, none                                                      | 32 unique hair styles    |
| `hairColor`        | string    | random      | hex color code or color name                                                               | e.g., "#FF6B6B"          |
| `skinTone`         | string    | "#F7D7C4"   | hex color code or color name                                                               | Head/face color          |
| `eyeStyle`         | string    | random      | normal, angry, sad, cynic, closed, thin                                                   |                           |
| `mouthStyle`       | string    | random      | normalSmile1, normalSmile2, eat, openMouth, openTooth, sad, angry, whistle, hate, nervous, mouth11 | 11 mouth expressions    |
| `outfitStyle`      | string    | random      | style01, style02, ..., style25                                                             | 25 outfit styles         |
| `accentColor`      | string    | random      | hex color code or color name                                                               | Outfit accent color      |
| `accessoryStyle`   | string    | none        | beard1-4, moustache1-4, waitressTie, glasses, roundedGlasses, stylishGlasses, futuristicGlasses, maskGoogle, mask, earphone, cap, blush, none | 18+ accessories          |
| `bgGradient`       | object    |             | { colors: string[], start?: Point, end?: Point }                                          | Background colors        |

## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License

MIT

## Assets

- Designer: [@Micah](https://www.figma.com/@Micah) on Figma
- Figma files: [Avatar Illustration System](https://www.figma.com/community/file/829741575478342595)
- DrawKit Illustrations: [Notion Style Avatar Creator](https://www.drawkit.com/illustrations/notion-style-avatar-creator) by [DrawKit](https://www.drawkit.com/)
