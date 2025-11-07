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
import Style26 from './style26';
import Style27 from './style27';
import Style28 from './style28';
import Style29 from './style29';
import Style30 from './style30';
import Style31 from './style31';
import Style32 from './style32';
import HairNone from './none';

interface Props {
  style: string;
  color?: string;
}

export default function Hair(props: Props) {
  const { style, color } = props;

  switch (style) {
    case 'style01':
      return <Style01 color={color} />;
    case 'style02':
      return <Style02 color={color} />;
    case 'style03':
      return <Style03 color={color} />;
    case 'style04':
      return <Style04 color={color} />;
    case 'style05':
      return <Style05 color={color} />;
    case 'style06':
      return <Style06 color={color} />;
    case 'style07':
      return <Style07 color={color} />;
    case 'style08':
      return <Style08 color={color} />;
    case 'style09':
      return <Style09 color={color} />;
    case 'style10':
      return <Style10 color={color} />;
    case 'style11':
      return <Style11 color={color} />;
    case 'style12':
      return <Style12 color={color} />;
    case 'style13':
      return <Style13 color={color} />;
    case 'style14':
      return <Style14 color={color} />;
    case 'style15':
      return <Style15 color={color} />;
    case 'style16':
      return <Style16 color={color} />;
    case 'style17':
      return <Style17 color={color} />;
    case 'style18':
      return <Style18 color={color} />;
    case 'style19':
      return <Style19 color={color} />;
    case 'style20':
      return <Style20 color={color} />;
    case 'style21':
      return <Style21 color={color} />;
    case 'style22':
      return <Style22 color={color} />;
    case 'style23':
      return <Style23 color={color} />;
    case 'style24':
      return <Style24 color={color} />;
    case 'style25':
      return <Style25 color={color} />;
    case 'style26':
      return <Style26 color={color} />;
    case 'style27':
      return <Style27 color={color} />;
    case 'style28':
      return <Style28 color={color} />;
    case 'style29':
      return <Style29 color={color} />;
    case 'style30':
      return <Style30 color={color} />;
    case 'style31':
      return <Style31 color={color} />;
    case 'style32':
      return <Style32 color={color} />;
    case 'none':
      return <HairNone />;
    default:
      return <HairNone />;
  }
}
