import * as React from 'react';
import Svg, { SvgProps, Rect, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Phone = (props: SvgProps) => {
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
      className="lucide lucide-smartphone-icon lucide-smartphone"
      {...props}
    >
      <Rect width={14} height={20} x={5} y={2} rx={2} ry={2} />
      <Path d="M12 18h.01" />
    </Svg>
  );
};
export default Phone;
