import type { ViewStyle } from 'react-native';

// Hair Styles (33 variants)
export const HairStyle = {
  style01: 'style01',
  style02: 'style02',
  style03: 'style03',
  style04: 'style04',
  style05: 'style05',
  style06: 'style06',
  style07: 'style07',
  style08: 'style08',
  style09: 'style09',
  style10: 'style10',
  style11: 'style11',
  style12: 'style12',
  style13: 'style13',
  style14: 'style14',
  style15: 'style15',
  style16: 'style16',
  style17: 'style17',
  style18: 'style18',
  style19: 'style19',
  style20: 'style20',
  style21: 'style21',
  style22: 'style22',
  style23: 'style23',
  style24: 'style24',
  style25: 'style25',
  style26: 'style26',
  style27: 'style27',
  style28: 'style28',
  style29: 'style29',
  style30: 'style30',
  style31: 'style31',
  style32: 'style32',
  none: 'none',
} as const;

// Head Styles (8 variants)
export const HeadStyle = {
  head01: 'head01',
  head02: 'head02',
  head03: 'head03',
  head04: 'head04',
  head05: 'head05',
  head06: 'head06',
  head07: 'head07',
  head08: 'head08',
} as const;

// Eye Styles (6 variants)
export const EyeStyle = {
  normal: 'normal',
  angry: 'angry',
  sad: 'sad',
  cynic: 'cynic',
  closed: 'closed',
  thin: 'thin',
} as const;

// Mouth Styles (11 variants)
export const MouthStyle = {
  normalSmile1: 'normalSmile1',
  normalSmile2: 'normalSmile2',
  eat: 'eat',
  openMouth: 'openMouth',
  openTooth: 'openTooth',
  sad: 'sad',
  angry: 'angry',
  whistle: 'whistle',
  hate: 'hate',
  nervous: 'nervous',
  mouth11: 'mouth11',
} as const;

// Outfit Styles (25 variants)
export const OutfitStyle = {
  style01: 'style01',
  style02: 'style02',
  style03: 'style03',
  style04: 'style04',
  style05: 'style05',
  style06: 'style06',
  style07: 'style07',
  style08: 'style08',
  style09: 'style09',
  style10: 'style10',
  style11: 'style11',
  style12: 'style12',
  style13: 'style13',
  style14: 'style14',
  style15: 'style15',
  style16: 'style16',
  style17: 'style17',
  style18: 'style18',
  style19: 'style19',
  style20: 'style20',
  style21: 'style21',
  style22: 'style22',
  style23: 'style23',
  style24: 'style24',
  style25: 'style25',
} as const;

// Accessory Styles (19 variants + none)
export const AccessoryStyle = {
  beard1: 'beard1',
  beard2: 'beard2',
  beard3: 'beard3',
  beard4: 'beard4',
  moustache1: 'moustache1',
  moustache2: 'moustache2',
  moustache3: 'moustache3',
  moustache4: 'moustache4',
  waitressTie: 'waitressTie',
  stylishGlasses: 'stylishGlasses',
  roundedGlasses: 'roundedGlasses',
  maskGoogle: 'maskGoogle',
  mask: 'mask',
  glasses: 'glasses',
  futuristicGlasses: 'futuristicGlasses',
  earphone: 'earphone',
  cap: 'cap',
  blush: 'blush',
  none: 'none',
} as const;

// Type exports
export type HairStyleType = typeof HairStyle[keyof typeof HairStyle];
export type HeadStyleType = typeof HeadStyle[keyof typeof HeadStyle];
export type EyeStyleType = typeof EyeStyle[keyof typeof EyeStyle];
export type MouthStyleType = typeof MouthStyle[keyof typeof MouthStyle];
export type OutfitStyleType = typeof OutfitStyle[keyof typeof OutfitStyle];
export type AccessoryStyleType = typeof AccessoryStyle[keyof typeof AccessoryStyle];

// Color types
export type HairColorType = string;
export type SkinToneType = string;
export type AccentColorType = string;

export interface AvatarConfig {
  hairStyle?: HairStyleType;
  hairColor?: HairColorType;
  headStyle?: HeadStyleType;
  skinTone?: SkinToneType;
  eyeStyle?: EyeStyleType;
  mouthStyle?: MouthStyleType;
  outfitStyle?: OutfitStyleType;
  accentColor?: AccentColorType;
  accessoryStyle?: AccessoryStyleType;
  bgGradient?: {
    colors: string[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
  };
}

export interface AvatarFullConfig extends AvatarConfig {
  // Extended config with defaults applied
}

export interface NiceAvatarProps extends AvatarConfig {
  style?: ViewStyle;
  size: number;
}

export type GenConfigFunc = (
  config?: Partial<AvatarFullConfig>
) => Required<AvatarFullConfig>;

export declare const genConfig: GenConfigFunc;
