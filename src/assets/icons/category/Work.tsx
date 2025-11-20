import * as React from 'react';
import Svg, { SvgProps, Path, Rect } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const Work = (props: SvgProps) => {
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
      className="lucide lucide-briefcase-business-icon lucide-briefcase-business"
      {...props}
    >
      <Path d="M12 12h.01M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M22 13a18.15 18.15 0 0 1-20 0" />
      <Rect width={20} height={14} x={2} y={6} rx={2} />
    </Svg>
  );
};
export default Work;
