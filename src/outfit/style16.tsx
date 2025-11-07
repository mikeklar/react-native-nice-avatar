import React from 'react';
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg';


interface Props {
  color?: string;
}

export default function Style16(props: Props) {
  const { color = '#000000' } = props;

  return (
    <Svg viewBox="0 0 306 306" style={{ width: '100%', height: '100%' }}>
      <G clipPath="url(#a)">
    <Path fill="#FF6B6B" d="M66.7 224.8s-11.7 3.7-15.8 9.4c-6.3 8.7-11.6 25.7-17.4 42.5-10.6 30.5-10.3 75.9-10.3 75.9h228.2s.2-49-8.3-82.4c-1.5-6-6.6-15.8-9-19.8-4.8-8-13.3-12-16.6-14.3 0 0 6.3 39-37.9 41.3-44.2 2.3-97.6-11.8-98.9-20-1.3-8.3-14-32.6-14-32.6Z"/>
    <Path fill="#1F2C39" stroke="#1F2C39" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="5.126" d="M231.6 354.4c-62.8 29-166.2 2.8-166.2 2.8s-2.1-25.5 5.5-71.4c.3-2.1.6-4.2.8-6.1 2.2-20.8-.5-47.4-5.9-56.4 0-2.3 2.4-1.7 5.1-4 1.1-.9 2.6-1 3.4-.4 1.4 2 5.2 11.8 6.3 13.9 11.2 20.7 28.3 34 51.7 36.3 31.9 3.2 45.2 2.7 61.1-.8 15.3-3.4 22.2-12.4 17.9-27.4-2.5-8.9-6.7-13.3-6.8-13.5 2.4 1 8.4 3.7 10.6 7.7.6 1 4.6 7.2 7.7 20.5 2.2 9.5 3.3 17.4 4.6 28.1 4.4 35 4.2 70.7 4.2 70.7Z"/>
    <Path fill="#FF6B6B" d="M174.3 283.8a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Zm.9 12.6a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Z"/>
  </G>
  <Defs>
    <ClipPath id="a">
      <Path fill="#fff" d="M0 0h306v306H0z"/>
    </ClipPath>
  </Defs>
    </Svg>
  );
}
