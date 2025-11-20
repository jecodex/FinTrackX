import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Hospital = (props: SvgProps) => {
  const { icon } = useThemeColors();
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      stroke={props.color ?? icon}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      className="lucide lucide-hospital-icon lucide-hospital"
      {...props}
    >
      <Path d="M12 7v4M14 21v-3a2 2 0 0 0-4 0v3M14 9h-4" />
      <Path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
      <Path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />
    </Svg>
  );
};
export default Hospital;
