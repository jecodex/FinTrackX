import { View } from 'react-native';
import React from 'react';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { COLOR_PALETTE, COLORS } from '../../constants/colors';
import { ICONS } from '../../constants/assetsPath';
import { useTotals } from '../../helper/useTotals';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCurrency } from '../../context/CurrencyContext';
import { useThemeColors } from '../../constants/theme';

export default function AnalysisBanner() {
  const { selectedCurrency } = useCurrency();
  const { expense, balance } = useTotals();
  const { border } = useThemeColors();
  return (
    <View className="px-[5%] py-6 flex-row justify-between items-center">
      <View>
        <View className="flex-row items-center gap-2">
          <ICONS.common.IncomeIcon color={COLORS.accent.income} />
          <KText>Total Balance</KText>
        </View>
        <KText variant="h1" fontFamily={FONTS.bold} color={COLORS.text.white}>
          {formatCurrency(balance, selectedCurrency)}
        </KText>
      </View>
      <View style={{ borderColor: border }} className="h-16 border-l mx-4" />
      <View>
        <View className="flex-row items-center gap-2">
          <ICONS.common.ExpenseIcon color={COLORS.accent.expense} />
          <KText>Total Expense</KText>
        </View>
        <KText
          variant="h1"
          fontFamily={FONTS.bold}
          color={COLOR_PALETTE.ACCENT.expense}
        >
          {formatCurrency(expense, selectedCurrency)}
        </KText>
      </View>
    </View>
  );
}
