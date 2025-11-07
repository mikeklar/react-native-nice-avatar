/**
 * Color constants for avatar customization
 * Each color category includes base and dark variants
 */

export interface ColorOption {
  name: string;
  base: string;
  dark: string;
}

export const hairColors: ColorOption[] = [
  {
    name: 'Light1',
    base: '#FFF6CA',
    dark: '#CBBA65',
  },
  {
    name: 'Light2',
    base: '#DFCB67',
    dark: '#B8A130',
  },
  {
    name: 'Medium1',
    base: '#C35C01',
    dark: '#7B3300',
  },
  {
    name: 'Medium2',
    base: '#82510C',
    dark: '#512F00',
  },
  {
    name: 'Medium3',
    base: '#432700',
    dark: '#000000',
  },
  {
    name: 'Medium4',
    base: '#787777',
    dark: '#3D3D3D',
  },
  {
    name: 'Dark1',
    base: '#000000',
    dark: '#000000',
  },
  {
    name: 'Pink',
    base: '#FF4790',
    dark: '#CC2568',
  },
  {
    name: 'Green',
    base: '#AAFF95',
    dark: '#42CB30',
  },
  {
    name: 'Blue',
    base: '#6ECFFF',
    dark: '#229EDD',
  },
];

export const skinTones: ColorOption[] = [
  {
    name: 'Light1',
    base: '#F7D7C4',
    dark: '#C3AB9D',
  },
  {
    name: 'Medium1',
    base: '#D8B094',
    dark: '#A88A75',
  },
  {
    name: 'Medium2',
    base: '#BB9167',
    dark: '#7F5E3E',
  },
  {
    name: 'Medium3',
    base: '#8E562E',
    dark: '#613618',
  },
  {
    name: 'Dark1',
    base: '#613D30',
    dark: '#392017',
  },
];

export const accentColors: ColorOption[] = [
  {
    name: 'White',
    base: '#FFFFFF',
    dark: '#DFDFDF',
  },
  {
    name: 'Red',
    base: '#FF6B6B',
    dark: '#C23434',
  },
  {
    name: 'Orange',
    base: '#FFB554',
    dark: '#DB7F07',
  },
  {
    name: 'Yellow',
    base: '#FFEF84',
    dark: '#E8BD0E',
  },
  {
    name: 'Green',
    base: '#AAFF95',
    dark: '#42CB30',
  },
  {
    name: 'Blue',
    base: '#6ECFFF',
    dark: '#229EDD',
  },
  {
    name: 'Purple',
    base: '#E5ADFF',
    dark: '#BE6AE5',
  },
  {
    name: 'LightGrey',
    base: '#C9C9C9',
    dark: '#969494',
  },
  {
    name: 'DarkGrey',
    base: '#8D8B8B',
    dark: '#5F5F5F',
  },
];

/**
 * Helper function to extract all base colors from a category
 */
export const getBaseColors = (colors: ColorOption[]): string[] => {
  return colors.map((color) => color.base);
};

/**
 * Helper function to extract all dark colors from a category
 */
export const getDarkColors = (colors: ColorOption[]): string[] => {
  return colors.map((color) => color.dark);
};

/**
 * Helper function to get all color values (base + dark) from a category
 */
export const getAllColors = (colors: ColorOption[]): string[] => {
  return colors.flatMap((color) => [color.base, color.dark]);
};
