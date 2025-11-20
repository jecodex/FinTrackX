import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Groceries = (props: SvgProps) => {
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
      className="lucide lucide-shopping-basket-icon lucide-shopping-basket"
      {...props}
    >
      <Path d="m15 11-1 9M19 11l-4-7M2 11h20M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4M4.5 15.5h15M5 11l4-7M9 11l1 9" />
    </Svg>
  );
};
export default Groceries;
