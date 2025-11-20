import * as React from 'react';
import Svg, { SvgProps, Path, Circle } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Delivery = (props: SvgProps) => {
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
      className="lucide lucide-truck-electric-icon lucide-truck-electric"
      {...props}
    >
      <Path d="M14 19V7a2 2 0 0 0-2-2H9M15 19H9M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14M2 13v5a1 1 0 0 0 1 1h2M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02" />
      <Circle cx={17} cy={19} r={2} />
      <Circle cx={7} cy={19} r={2} />
    </Svg>
  );
};
export default Delivery;
