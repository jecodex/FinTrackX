import * as React from 'react';
import Svg, { SvgProps, G, Rect, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const DashboardOutlineIcon = (props: SvgProps) => {
  const { icon } = useThemeColors();
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" {...props}>
      <G fill="none" stroke={props.color ?? icon}>
        <Rect
          width={18.5}
          height={18.5}
          x={2.75}
          y={2.75}
          strokeWidth={1.5}
          rx={6}
        />
        <Path
          strokeLinecap="round"
          strokeWidth={1.6}
          d="M7.672 16.222v-5.099m4.451 5.099V7.778m4.205 8.444V9.82"
        />
      </G>
    </Svg>
  );
};
export default DashboardOutlineIcon;
