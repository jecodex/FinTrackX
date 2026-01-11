import * as React from 'react';
import Svg, { SvgProps, Rect, Path, Circle } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';

type Props = SvgProps & {
  size?: number;
};

const WalletIcon: React.FC<Props> = ({ size, ...props }) => {
  const { icon } = useThemeColors();
  const finalSize = size ?? 24;
  const strokeColor = props.color ?? icon;

  return (
    <Svg
      width={finalSize}
      height={finalSize}
      viewBox="0 0 24 24"
      fill="none"
      stroke={strokeColor}
      strokeWidth={1.5}
      {...props}
    >
      {/* Main wallet body (rounded rectangle) */}
      <Rect
        x={2}
        y={6}
        width={20}
        height={12}
        rx={2}
        ry={2}
        stroke={strokeColor}
        strokeWidth={1.5}
        fill="none"
      />

      {/* Wallet flap / fold */}
      <Path
        d="M2 9h14"
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner pocket line */}
      <Path
        d="M6 13h8"
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Clasp / button on the right */}
      <Circle
        cx={19}
        cy={12}
        r={1.2}
        fill={strokeColor}
        stroke="none"
      />
    </Svg>
  );
};

export default WalletIcon;
