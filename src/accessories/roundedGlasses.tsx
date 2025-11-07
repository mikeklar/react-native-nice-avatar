import React from 'react';
import Svg, { Path } from 'react-native-svg';

export default function RoundedGlasses() {
  return (
    <Svg viewBox="0 0 306 306" style={{ width: '100%', height: '100%' }}>
      <Path fill="#1F2C39" d="M201.9 158.1s1.2 6.8 9.1 10.2c2 .8 4.1-.5 4.1-2.7-.1 0-12.7-6.7-13.2-7.5Zm-61.8 0s3.7 8.4 14.8 10.4c11.1 2.1 21.2-5.9 25.9-19.3 0 0-3.8 12.4-19 14.7-15 2.5-21.7-5.8-21.7-5.8Z"/>
  <Path stroke="#1F2C39" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="3" d="M183.001 139.4c-.3 14.3-11.8 25.8-25.7 25.8-13.9 0-25-11.5-25-25.8.1-14.4 11.6-26.2 25.7-26.2s25.4 11.8 25 26.2Zm13.699-3.3c1.6-12.9 10-23 19.9-23 10.7 0 18.9 11.8 18.3 26.2-.6 14.3-9.6 25.8-20.1 25.8-3.9 0-7.4-1.5-10.3-4.2m-71.9-24.3h-14.2m64.7 0s11.9-4.6 13.4 0"/>
    </Svg>
  );
}
