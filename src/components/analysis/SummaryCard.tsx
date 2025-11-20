import { View } from 'react-native';
import React from 'react';
import { ICONS } from '../../constants/assetsPath';
import { COLOR_PALETTE } from '../../constants/colors';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { useThemeColors } from '../../constants/theme';

export default function SummaryCard({ currentData }: any) {
  const { card, border } = useThemeColors();
  return (
    <View className="flex-row justify-between gap-4 pb-6">
      <View
        style={{ backgroundColor: card, borderColor: border }}
        className="border p-4 rounded-3xl flex-1 flex-col justify-center items-center "
      >
        <View
          style={{ borderColor: COLOR_PALETTE.ACCENT.income }}
          className="border h-9 w-9 rounded-xl justify-center items-center"
        >
          <ICONS.common.IncomeIcon color={COLOR_PALETTE.ACCENT.income} />
        </View>
        <KText variant="h2">Income</KText>
        <KText
          variant="h2"
          fontFamily={FONTS.bold}
          color={COLOR_PALETTE.ACCENT.income}
        >
          ${currentData.totalIncome.toLocaleString()}
        </KText>
      </View>
      <View
        style={{ backgroundColor: card, borderColor: border }}
        className="border p-4 rounded-3xl flex-1 justify-center items-center "
      >
        <View
          style={{ borderColor: COLOR_PALETTE.ACCENT.expense }}
          className="border h-9 w-9 rounded-xl justify-center items-center"
        >
          <ICONS.common.ExpenseIcon color={COLOR_PALETTE.ACCENT.expense} />
        </View>
        <KText variant="h2">Expense</KText>
        <KText
          variant="h2"
          fontFamily={FONTS.bold}
          color={COLOR_PALETTE.ACCENT.expense}
        >
          -${currentData.totalExpense.toLocaleString()}
        </KText>
      </View>
    </View>
  );
}
