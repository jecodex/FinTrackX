import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLOR_PALETTE } from '../../constants/colors';
import KText from '../global/KText';
import { useThemeColors } from '../../constants/theme';

export default function KTabs({ tabs, activeTab, handleTabPress }: any) {
  const { text, activeButton } = useThemeColors();
  return (
    <View className="flex-row justify-between items-center rounded-full p-2">
      {tabs.map((tab: any) => (
        <TouchableOpacity
          activeOpacity={0.6}
          style={{
            backgroundColor: activeTab === tab ? activeButton : 'transparent',
          }}
          key={tab}
          className={'flex-1 p-2 mx-1 rounded-full '}
          onPress={() => handleTabPress(tab)}
        >
          <KText
            textAlign="center"
            color={activeTab === tab ? COLOR_PALETTE.LIGHT.text.white : text}
          >
            {tab}
          </KText>
        </TouchableOpacity>
      ))}
    </View>
  );
}
