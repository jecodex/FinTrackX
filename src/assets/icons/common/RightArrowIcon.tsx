import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const RightArrowIcon = (props: SvgProps) => {
  const { icon } = useThemeColors();
  return (
    <Svg
      fill="none"
      stroke={props.color ?? icon}
      strokeWidth={1.5}
      className="size-6"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      {...props}
    >
      <Path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.25 4.5 7.5 7.5-7.5 7.5"
      />
    </Svg>
  );
};
export default RightArrowIcon;
