import { TouchableOpacity, View } from 'react-native';
import React from 'react';
import KText from '../global/KText';
import { ICONS } from '../../constants/assetsPath';
import LinearGradient from 'react-native-linear-gradient';
import { COLOR_PALETTE } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import { navigate } from '../../utils/navigate';
import { ROUTES } from '../../constants/routes';
import { useThemeContext } from '../../context/ThemeContext';
import { useTotals } from '../../helper/useTotals';
import { useCurrency } from '../../context/CurrencyContext';
import { formatCurrency } from '../../utils/formatCurrency';

export default function BalanceCard() {
  const { isDark } = useThemeContext();
  const { income, expense, transfer, balance } = useTotals();
  const { selectedCurrency } = useCurrency();

  // const formatAmount = (value: number) =>
  //   `$${(value || 0).toLocaleString('en-US')}`;

  return (
    <LinearGradient
      colors={
        isDark
          ? COLOR_PALETTE.DARK.gradient.balanceCard
          : COLOR_PALETTE.LIGHT.gradient.balanceCard
      }
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ padding: 15, borderRadius: 20 }}
    >
      {/* 🔹 Top Section */}
      <View className="flex-row justify-between items-start">
        <View>
          <KText color={COLOR_PALETTE.LIGHT.text.white}>Total Balance</KText>
          <KText variant="h1" color={COLOR_PALETTE.LIGHT.text.white}>
            {/* {formatAmount(balance)} */}
            {formatCurrency(balance, selectedCurrency)}
          </KText>
        </View>

        <TouchableOpacity
          onPress={() => navigate(ROUTES.ADD_TRANSCTION)}
          activeOpacity={0.7}
        >
          <ICONS.common.AddTransactionIcon
            color={COLOR_PALETTE.LIGHT.icon.white}
            height={28}
            width={28}
          />
        </TouchableOpacity>
      </View>

      {/* 🔹 Bottom Totals */}
      <View className="flex-row justify-between mt-4">
        {/* Income */}
        <View className="items-start">
          <View className="flex-row items-center gap-1">
            <ICONS.common.IncomeIcon
              color={COLOR_PALETTE.ACCENT.income}
              height={18}
              width={18}
            />
            <KText color={COLOR_PALETTE.LIGHT.text.white}>Income</KText>
          </View>
          <KText
            variant="h2"
            color={COLOR_PALETTE.LIGHT.text.white}
            fontFamily={FONTS.semiBold}
          >
            {/* {formatAmount(income)} */}
            {formatCurrency(income, selectedCurrency)}
          </KText>
        </View>

        {/* Transfer */}
        <View className="items-start">
          <View className="flex-row items-center gap-1">
            <ICONS.common.TransferIcon
              color={COLOR_PALETTE.ACCENT.transfer}
              height={18}
              width={18}
            />
            <KText color={COLOR_PALETTE.LIGHT.text.white}>Transfer</KText>
          </View>
          <KText
            variant="h2"
            color={COLOR_PALETTE.LIGHT.text.white}
            fontFamily={FONTS.semiBold}
          >
            {/* {formatAmount(transfer)} */}
            {formatCurrency(transfer, selectedCurrency)}
          </KText>
        </View>

        {/* Expense */}
        <View className="items-start">
          <View className="flex-row items-center gap-1">
            <ICONS.common.ExpenseIcon
              color={COLOR_PALETTE.ACCENT.expense}
              height={18}
              width={18}
            />
            <KText color={COLOR_PALETTE.LIGHT.text.white}>Expense</KText>
          </View>
          <KText
            variant="h2"
            color={COLOR_PALETTE.LIGHT.text.white}
            fontFamily={FONTS.semiBold}
          >
            {/* {formatAmount(expense)} */}
            {formatCurrency(expense, selectedCurrency)}
          </KText>
        </View>
      </View>
    </LinearGradient>
  );
}
