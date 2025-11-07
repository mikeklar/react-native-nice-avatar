import React from 'react';

import NormalSmile1 from './normalSmile1';
import NormalSmile2 from './normalSmile2';
import Eat from './eat';
import OpenMouth from './openMouth';
import OpenTooth from './openTooth';
import Sad from './sad';
import Angry from './angry';
import Whistle from './whistle';
import Hate from './hate';
import Nervous from './nervous';
import Mouth11 from './mouth11';

interface Props {
  style: string;
}

export default function Mouth(props: Props) {
  const { style } = props;

  switch (style) {
    case 'normalSmile1':
      return <NormalSmile1 />;
    case 'normalSmile2':
      return <NormalSmile2 />;
    case 'eat':
      return <Eat />;
    case 'openMouth':
      return <OpenMouth />;
    case 'openTooth':
      return <OpenTooth />;
    case 'sad':
      return <Sad />;
    case 'angry':
      return <Angry />;
    case 'whistle':
      return <Whistle />;
    case 'hate':
      return <Hate />;
    case 'nervous':
      return <Nervous />;
    case 'mouth11':
      return <Mouth11 />;
    default:
      return <NormalSmile1 />;
  }
}
