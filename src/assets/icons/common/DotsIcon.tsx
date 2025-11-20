import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const DotsIcon = (props: SvgProps) => {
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
        d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm6 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm6 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
      />
    </Svg>
  );
};
export default DotsIcon;
