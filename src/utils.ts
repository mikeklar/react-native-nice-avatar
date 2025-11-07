import type {
  AvatarFullConfig,
  EyeStyleType,
  GenConfigFunc,
  HeadStyleType,
  HairStyleType,
  MouthStyleType,
  OutfitStyleType,
  AccessoryStyleType,
} from './types';
import {
  EyeStyle,
  HeadStyle,
  HairStyle,
  MouthStyle,
  OutfitStyle,
  AccessoryStyle,
} from './types';
import {
  hairColors,
  skinTones,
  accentColors,
  getBaseColors,
} from './constants/colors';

/**
 * Pick random one from the list
 */
interface PickRandomOpt<T> {
  avoidList?: T[];
  usually?: T[];
}

type PickRandomFromList = <T>(
  data: T[],
  opt?: PickRandomOpt<T | undefined>
) => T;

export const pickRandomFromList: PickRandomFromList = (
  data,
  { avoidList = [], usually = [] } = {}
) => {
  // Filter out avoid options
  const avoidSet = new Set(avoidList.filter((item) => Boolean(item)));
  let myData = data.filter((item) => !avoidSet.has(item));

  // Increase selecting possibility of usually options
  const usuallyData = usually
    .filter(Boolean)
    .reduce((acc, cur) => acc.concat(new Array(15).fill(cur)), [] as any[]);
  myData = myData.concat(usuallyData);

  // Pick random one from the list
  const amount = myData.length;
  const randomIdx = Math.floor(Math.random() * amount);
  return myData[randomIdx];
};

/**
 * Generate avatar configurations
 */
interface DefaultOptions {
  hairStyle: HairStyleType[];
  hairColor: string[];
  headStyle: HeadStyleType[];
  skinTone: string[];
  eyeStyle: EyeStyleType[];
  mouthStyle: MouthStyleType[];
  outfitStyle: OutfitStyleType[];
  accentColor: string[];
  accessoryStyle: AccessoryStyleType[];
}

export const defaultOptions: DefaultOptions = {
  hairStyle: Object.values(HairStyle),
  hairColor: getBaseColors(hairColors),
  headStyle: Object.values(HeadStyle),
  skinTone: getBaseColors(skinTones),
  eyeStyle: Object.values(EyeStyle),
  mouthStyle: Object.values(MouthStyle),
  outfitStyle: Object.values(OutfitStyle),
  accentColor: getBaseColors(accentColors),
  accessoryStyle: Object.values(AccessoryStyle),
};

export const genConfig: GenConfigFunc = (userConfig = {}) => {
  const response = {} as Required<AvatarFullConfig>;

  // Hair
  response.hairStyle =
    userConfig.hairStyle ||
    pickRandomFromList(defaultOptions.hairStyle, {
      usually: ['style01', 'style02', 'style03'],
    });

  response.hairColor =
    userConfig.hairColor || pickRandomFromList(defaultOptions.hairColor);

  // Head
  response.headStyle =
    userConfig.headStyle || pickRandomFromList(defaultOptions.headStyle);

  response.skinTone =
    userConfig.skinTone || pickRandomFromList(defaultOptions.skinTone);

  // Eyes
  response.eyeStyle =
    userConfig.eyeStyle || pickRandomFromList(defaultOptions.eyeStyle);

  // Mouth
  response.mouthStyle =
    userConfig.mouthStyle || pickRandomFromList(defaultOptions.mouthStyle);

  // Outfit
  response.outfitStyle =
    userConfig.outfitStyle || pickRandomFromList(defaultOptions.outfitStyle);

  response.accentColor =
    userConfig.accentColor || pickRandomFromList(defaultOptions.accentColor);

  // Accessories
  response.accessoryStyle =
    userConfig.accessoryStyle ||
    pickRandomFromList(defaultOptions.accessoryStyle, { usually: ['none'] });

  // Background gradient (optional)
  if (userConfig.bgGradient) {
    response.bgGradient = userConfig.bgGradient;
  }

  return response;
};
