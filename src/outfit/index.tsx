import React from 'react';

import Style01 from './style01';
import Style02 from './style02';
import Style03 from './style03';
import Style04 from './style04';
import Style05 from './style05';
import Style06 from './style06';
import Style07 from './style07';
import Style08 from './style08';
import Style09 from './style09';
import Style10 from './style10';
import Style11 from './style11';
import Style12 from './style12';
import Style13 from './style13';
import Style14 from './style14';
import Style15 from './style15';
import Style16 from './style16';
import Style17 from './style17';
import Style18 from './style18';
import Style19 from './style19';
import Style20 from './style20';
import Style21 from './style21';
import Style22 from './style22';
import Style23 from './style23';
import Style24 from './style24';
import Style25 from './style25';

interface Props {
  style: string;
  accentColor?: string;
}

export default function Outfit(props: Props) {
  const { style, accentColor } = props;

  switch (style) {
    case 'style01':
      return <Style01 color={accentColor} />;
    case 'style02':
      return <Style02 color={accentColor} />;
    case 'style03':
      return <Style03 color={accentColor} />;
    case 'style04':
      return <Style04 color={accentColor} />;
    case 'style05':
      return <Style05 color={accentColor} />;
    case 'style06':
      return <Style06 color={accentColor} />;
    case 'style07':
      return <Style07 color={accentColor} />;
    case 'style08':
      return <Style08 color={accentColor} />;
    case 'style09':
      return <Style09 color={accentColor} />;
    case 'style10':
      return <Style10 color={accentColor} />;
    case 'style11':
      return <Style11 color={accentColor} />;
    case 'style12':
      return <Style12 color={accentColor} />;
    case 'style13':
      return <Style13 color={accentColor} />;
    case 'style14':
      return <Style14 color={accentColor} />;
    case 'style15':
      return <Style15 color={accentColor} />;
    case 'style16':
      return <Style16 color={accentColor} />;
    case 'style17':
      return <Style17 color={accentColor} />;
    case 'style18':
      return <Style18 color={accentColor} />;
    case 'style19':
      return <Style19 color={accentColor} />;
    case 'style20':
      return <Style20 color={accentColor} />;
    case 'style21':
      return <Style21 color={accentColor} />;
    case 'style22':
      return <Style22 color={accentColor} />;
    case 'style23':
      return <Style23 color={accentColor} />;
    case 'style24':
      return <Style24 color={accentColor} />;
    case 'style25':
      return <Style25 color={accentColor} />;
    default:
      return <Style01 color={accentColor} />;
  }
}
