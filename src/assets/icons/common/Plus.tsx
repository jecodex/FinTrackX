import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
import { useThemeColors } from '../../../constants/theme';

type Props = SvgProps & {
  size?: number;
};

const AddCategoryIcon: React.FC<Props> = ({ size, ...props }) => {
  const { icon } = useThemeColors();
  const finalSize = size ?? 24;

  return (
    <Svg
      fill="none"
      stroke={props.color ?? icon}
      strokeWidth={1.5}
      viewBox="0 0 24 24"
      width={finalSize}
      height={finalSize}
      {...props}
    >
      <Path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4.5v15m7.5-7.5h-15"
      />
    </Svg>
  );
};

export default AddCategoryIcon;
