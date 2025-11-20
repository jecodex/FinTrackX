import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import KModal from '../global/KModal';
import { ICONS } from '../../constants/assetsPath';
import { FONTS } from '../../constants/fonts';
import KText from '../global/KText';
import { useThemeColors } from '../../constants/theme';
import { COLOR_PALETTE } from '../../constants/colors';

export default function TransactionFilter({
  showFilterModal,
  setShowFilterModal,
  setShowCategoryModal,
  selectedCategory,
  setSelectedCategory,
  setShowDateModal,
  date,
  setDate,
}: any) {
  const newDate = new Date(date as any).toLocaleDateString();
  const { border, activeButton } = useThemeColors();
  return (
    <KModal visible={showFilterModal} onClose={() => setShowFilterModal(false)}>
      <View className="gap-6">
        <View className="flex-row items-center gap-2 ">
          <ICONS.common.FilterIcon />
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            Transactions Filter
          </KText>
        </View>
        <View className="gap-4">
          <TouchableOpacity
            onPress={() => setShowCategoryModal(true)}
            style={{ borderColor: border }}
            className="border flex-row justify-between items-center p-3 rounded-2xl"
          >
            <View className="flex-row gap-2">
              <ICONS.tab.CategoryOutlineIcon />
              <KText variant="h3">Category Filter</KText>
            </View>
            {selectedCategory && <KText>{selectedCategory?.name}</KText>}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowDateModal(true)}
            style={{ borderColor: border }}
            className="border flex-row justify-between items-center p-3 rounded-2xl"
          >
            <View className="flex-row gap-2">
              <ICONS.common.CalendarIcon />
              <KText variant="h3">Date Filter</KText>
            </View>
            <KText>{date ? newDate : ''}</KText>
          </TouchableOpacity>
        </View>
        <View className="flex-row justify-between items-center">
          <TouchableOpacity
            onPress={() => {
              setSelectedCategory('');
              setDate('');
            }}
            style={{ borderColor: border }}
            className="border py-2 rounded-xl px-4"
          >
            <KText>Reset</KText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowFilterModal(false)}
            style={{ backgroundColor: activeButton }}
            className="py-2 rounded-xl px-4"
          >
            <KText color={COLOR_PALETTE.LIGHT.text.white}>DONE</KText>
          </TouchableOpacity>
        </View>
      </View>
    </KModal>
  );
}
