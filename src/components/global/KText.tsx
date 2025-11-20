import { View, Text, TextStyle } from 'react-native';
import React from 'react';
import { COLOR_PALETTE } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import { RFValue } from 'react-native-responsive-fontsize';
import { useThemeContext } from '../../context/ThemeContext';

interface Props {
  variant?:
    | 'default'
    | 'title'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'h7'
    | 'h8';
  fontSize?: number;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  color?: string;
  fontWeight?: TextStyle['fontWeight'];
  textTransform?: TextStyle['textTransform'];
  textDecorationLine?: TextStyle['textDecorationLine'];
  style?: TextStyle | TextStyle[];
  children?: React.ReactNode;
  numberOfLines?: number;
  onLayout?: (event: object) => void;
  fontFamily?: string;
}

const KText: React.FC<Props> = ({
  variant = 'default',
  fontSize,
  textAlign = 'left',
  color,
  fontWeight = 'normal',
  textTransform,
  textDecorationLine,
  style,
  children,
  numberOfLines,
  onLayout,
  fontFamily,
  ...props
}) => {
  let computedFontSize: number;
  const { isDark } = useThemeContext();

  switch (variant) {
    case 'title':
      computedFontSize = RFValue(fontSize || 18);
      fontFamily = fontFamily || FONTS.semiBold;
      style = [{ lineHeight: 22 }];
      break;
    case 'h1':
      computedFontSize = RFValue(fontSize || 24);
      break;
    case 'h2':
      computedFontSize = RFValue(fontSize || 14);
      style = [{ lineHeight: 22 }];
      break;
    case 'h3':
      computedFontSize = fontSize || 14;
      break;
    case 'h4':
      computedFontSize = fontSize || 12;
      break;
    case 'h5':
      computedFontSize = fontSize || 10;
      break;
    case 'h6':
      computedFontSize = fontSize || 12;
      break;
    case 'h7':
      computedFontSize = fontSize || 10;
      break;
    case 'h8':
      computedFontSize = fontSize || 8;
      break;
    case 'default':
    default:
      computedFontSize = RFValue(fontSize || 12);
      style = [{ lineHeight: 20 }];
      break;
  }

  return (
    <View>
      <Text
        onLayout={onLayout}
        style={[
          {
            color:
              color ??
              (isDark
                ? COLOR_PALETTE.DARK.text.default
                : COLOR_PALETTE.LIGHT.text.default),
            fontSize: computedFontSize,
            fontWeight: fontWeight,
            textAlign,
            textTransform,
            textDecorationLine,
            fontFamily: fontFamily || FONTS.regular,
            flexWrap: 'wrap',
          },
          style,
        ]}
        numberOfLines={numberOfLines !== undefined ? numberOfLines : undefined}
        {...props}
      >
        {children}
      </Text>
    </View>
  );
};

export default KText;
