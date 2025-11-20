import * as React from 'react';
import Svg, { SvgProps, Path, Rect } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Online = (props: SvgProps) => {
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
      className="lucide lucide-monitor-play-icon lucide-monitor-play"
      {...props}
    >
      <Path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56zM12 17v4M8 21h8" />
      <Rect width={20} height={14} x={2} y={3} rx={2} />
    </Svg>
  );
};
export default Online;
