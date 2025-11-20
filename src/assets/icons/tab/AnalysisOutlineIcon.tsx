import * as React from 'react';
import Svg, { SvgProps, G, Rect, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';
const AnalysisOutlineIcon = (props: SvgProps) => {
  const { icon } = useThemeColors();
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" {...props}>
      <G fill="none" stroke={props.color ?? icon} strokeWidth={1.5}>
        <Rect width={18.5} height={18.5} x={2.75} y={2.75} rx={6} />
        <Path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m7 14.844 2.322-3.09a.947.947 0 0 1 .588-.36.948.948 0 0 1 .673.123l2.265 1.43c.21.132.46.176.702.124a.948.948 0 0 0 .597-.398l2.332-3.517"
        />
        <Path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m13.683 9.678 2.796-.522.521 2.797"
        />
      </G>
    </Svg>
  );
};
export default AnalysisOutlineIcon;
