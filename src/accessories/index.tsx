import React from 'react';

import Beard1 from './beard1';
import Beard2 from './beard2';
import Beard3 from './beard3';
import Beard4 from './beard4';
import Moustache1 from './moustache1';
import Moustache2 from './moustache2';
import Moustache3 from './moustache3';
import Moustache4 from './moustache4';
import WaitressTie from './waitressTie';
import StylishGlasses from './stylishGlasses';
import RoundedGlasses from './roundedGlasses';
import MaskGoogle from './maskGoogle';
import Mask from './mask';
import Glasses from './glasses';
import FuturisticGlasses from './futuristicGlasses';
import Earphone from './earphone';
import Cap from './cap';
import Blush from './blush';
import AccessoriesNone from './none';

interface Props {
  style: string;
  hairColor?: string;
  accentColor?: string;
}

export default function Accessories(props: Props) {
  const { style, hairColor, accentColor } = props;

  switch (style) {
    case 'beard1':
      return <Beard1 color={hairColor} />;
    case 'beard2':
      return <Beard2 color={hairColor} />;
    case 'beard3':
      return <Beard3 color={hairColor} />;
    case 'beard4':
      return <Beard4 color={hairColor} />;
    case 'moustache1':
      return <Moustache1 color={hairColor} />;
    case 'moustache2':
      return <Moustache2 color={hairColor} />;
    case 'moustache3':
      return <Moustache3 color={hairColor} />;
    case 'moustache4':
      return <Moustache4 color={hairColor} />;
    case 'waitressTie':
      return <WaitressTie color={accentColor} />;
    case 'stylishGlasses':
      return <StylishGlasses />;
    case 'roundedGlasses':
      return <RoundedGlasses />;
    case 'maskGoogle':
      return <MaskGoogle />;
    case 'mask':
      return <Mask />;
    case 'glasses':
      return <Glasses />;
    case 'futuristicGlasses':
      return <FuturisticGlasses />;
    case 'earphone':
      return <Earphone />;
    case 'cap':
      return <Cap color={accentColor} />;
    case 'blush':
      return <Blush />;
    case 'none':
      return <AccessoriesNone />;
    default:
      return <AccessoriesNone />;
  }
}
