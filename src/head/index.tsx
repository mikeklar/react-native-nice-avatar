import React from 'react';

import Head01 from './head01';
import Head02 from './head02';
import Head03 from './head03';
import Head04 from './head04';
import Head05 from './head05';
import Head06 from './head06';
import Head07 from './head07';
import Head08 from './head08';

interface Props {
  style: string;
  skinTone?: string;
}

export default function Head(props: Props) {
  const { style, skinTone } = props;

  switch (style) {
    case 'head01':
      return <Head01 color={skinTone} />;
    case 'head02':
      return <Head02 color={skinTone} />;
    case 'head03':
      return <Head03 color={skinTone} />;
    case 'head04':
      return <Head04 color={skinTone} />;
    case 'head05':
      return <Head05 color={skinTone} />;
    case 'head06':
      return <Head06 color={skinTone} />;
    case 'head07':
      return <Head07 color={skinTone} />;
    case 'head08':
      return <Head08 color={skinTone} />;
    default:
      return <Head01 color={skinTone} />;
  }
}
