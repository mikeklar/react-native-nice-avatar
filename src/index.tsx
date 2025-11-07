/* eslint-disable react-native/no-inline-styles */
import React, { type FC } from 'react';
import { View, Platform } from 'react-native';

import type { NiceAvatarProps } from './types';
import { genConfig } from './utils';

import Head from './head';
import Hair from './hair';
import Eyes from './eyes';
import Mouth from './mouth';
import Outfit from './outfit';
import Accessories from './accessories';

const ReactNiceAvatar: FC<NiceAvatarProps> = (props) => {
  const { style, size = 100 } = props;
  const config = genConfig(props);

  const backgroundColor = config.bgGradient?.colors?.[0] || '#9287FF';

  const avatarContent = (
    <>
      <Head style={config.headStyle} skinTone={config.skinTone} />
      <Hair style={config.hairStyle} color={config.hairColor} />
      <Eyes style={config.eyeStyle} />
      <Mouth style={config.mouthStyle} />
      <Outfit style={config.outfitStyle} accentColor={config.accentColor} />
      <Accessories
        style={config.accessoryStyle}
        hairColor={config.hairColor}
        accentColor={config.accentColor}
      />
    </>
  );

  const contentContainer = (
    <View
      style={{
        width: size,
        height: size,
        transform: [{ scale: 1.2 }],
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {avatarContent}
    </View>
  );

  // For web: simple rendering with solid color background
  if (Platform.OS === 'web') {
    return (
      <View
        style={{
          height: size,
          width: size,
          overflow: 'hidden',
          borderRadius: size / 2,
          backgroundColor: backgroundColor,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          ...style,
        } as any}
      >
        {contentContainer}
      </View>
    );
  }

  // For native platforms: simple view with solid color background
  return (
    <View
      style={{
        height: size,
        width: size,
        overflow: 'hidden',
        borderRadius: size / 2,
        backgroundColor: backgroundColor,
        justifyContent: 'center',
        alignItems: 'center',
        ...style,
      }}
    >
      {contentContainer}
    </View>
  );
};

export default ReactNiceAvatar;

export { genConfig } from './utils';
export * from './types';
