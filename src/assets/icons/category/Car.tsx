import * as React from 'react';
import Svg, { SvgProps, Path, Rect } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Car = (props: SvgProps) => {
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
      className="lucide lucide-car-front-icon lucide-car-front"
      {...props}
    >
      <Path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8M7 14h.01M17 14h.01" />
      <Rect width={18} height={8} x={3} y={10} rx={2} />
      <Path d="M5 18v2M19 18v2" />
    </Svg>
  );
};
export default Car;
