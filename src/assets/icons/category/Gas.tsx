import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Gas = (props: SvgProps) => {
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
      className="lucide lucide-fuel-icon lucide-fuel"
      {...props}
    >
      <Path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16M2 21h13M3 9h11" />
    </Svg>
  );
};
export default Gas;
