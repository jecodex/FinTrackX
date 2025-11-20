import * as React from 'react';
import Svg, { SvgProps, Rect, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Gifts = (props: SvgProps) => {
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
      className="lucide lucide-gift-icon lucide-gift"
      {...props}
    >
      <Rect width={18} height={4} x={3} y={8} rx={1} />
      <Path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </Svg>
  );
};
export default Gifts;
