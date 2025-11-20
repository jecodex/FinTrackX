import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const WarningIcon = (props: SvgProps) => {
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
        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
      />
    </Svg>
  );
};
export default WarningIcon;
