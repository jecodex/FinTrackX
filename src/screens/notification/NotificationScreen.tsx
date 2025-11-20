import { View } from 'react-native';
import React from 'react';
import { COLOR_PALETTE } from '../../constants/colors';
import KText from '../../components/global/KText';
import { FONTS } from '../../constants/fonts';
import { ICONS } from '../../constants/assetsPath';
import { useThemeColors } from '../../constants/theme';

export default function NotificationScreen() {
  const { backgroundSecondary, iconWrapper } = useThemeColors();
  return (
    <View
      style={{ backgroundColor: backgroundSecondary }}
      className="flex-1 rounded-t-3xl p-[5%] gap-4"
    >
      <KText>Today</KText>
      <View>
        <View className="gap-4">
          <View className="flex-row gap-3">
            <View
              className="w-9 h-9 rounded-full justify-center items-center"
              style={{ backgroundColor: iconWrapper }}
            >
              <ICONS.common.NotificationIcon />
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-center">
                <KText variant="h2" fontFamily={FONTS.semiBold}>
                  Reminder!
                </KText>
                <KText color={COLOR_PALETTE.LIGHT.text.active}>
                  17:00 - April 24
                </KText>
              </View>
              <KText>
                Set up your automatic savings to meet your savings goal...
              </KText>
            </View>
          </View>
          <View
            style={{ borderColor: COLOR_PALETTE.LIGHT.border.blue }}
            className="border-t"
          />
          <View className="flex-row gap-3">
            <View
              className="w-9 h-9 rounded-full justify-center items-center"
              style={{ backgroundColor: iconWrapper }}
            >
              <ICONS.common.NotificationIcon />
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-center">
                <KText variant="h2" fontFamily={FONTS.semiBold}>
                  New update
                </KText>
                <KText color={COLOR_PALETTE.LIGHT.text.active}>
                  17:00 - April 24
                </KText>
              </View>
              <KText>
                Set up your automatic savings to meet your savings goal...
              </KText>
            </View>
          </View>
          <View
            style={{ borderColor: COLOR_PALETTE.LIGHT.border.blue }}
            className="border-t"
          />
        </View>
      </View>
    </View>
  );
}
