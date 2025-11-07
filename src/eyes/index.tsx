import React from 'react';

import Normal from './normal';
import Angry from './angry';
import Sad from './sad';
import Cynic from './cynic';
import Closed from './closed';
import Thin from './thin';

interface Props {
  style: string;
}

export default function Eyes(props: Props) {
  const { style } = props;

  switch (style) {
    case 'normal':
      return <Normal />;
    case 'angry':
      return <Angry />;
    case 'sad':
      return <Sad />;
    case 'cynic':
      return <Cynic />;
    case 'closed':
      return <Closed />;
    case 'thin':
      return <Thin />;
    default:
      return <Normal />;
  }
}
