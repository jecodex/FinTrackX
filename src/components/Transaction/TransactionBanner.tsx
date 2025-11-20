import { View, TouchableOpacity } from 'react-native';
import KText from '../global/KText';
import { useThemeColors } from '../../constants/theme';
import { ICONS } from '../../constants/assetsPath';
import { COLOR_PALETTE } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import { useTotals } from '../../helper/useTotals';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCurrency } from '../../context/CurrencyContext';

export default function TransactionBanner({ activeTab, setActiveTab }: any) {
  const { card, border } = useThemeColors();
  const { balance, income, expense, transfer } = useTotals();
  const { selectedCurrency } = useCurrency();

  const tabValues: Record<'Income' | 'Expense' | 'Transfer', number> = {
    Income: income,
    Expense: expense,
    Transfer: transfer,
  };

  const renderTab = (
    label: string,
    Icon: any,
    color: string,
    key: 'Income' | 'Transfer' | 'Expense',
  ) => {
    const isActive = activeTab === key;

    return (
      <TouchableOpacity
        onPress={() => setActiveTab(key)}
        activeOpacity={0.8}
        style={{
          backgroundColor: card,
          borderColor: isActive ? color : border,
          borderWidth: 2,
        }}
        className="flex-1 py-3 rounded-3xl items-center"
      >
        <Icon color={color} />
        <KText variant="h3">{label}</KText>
        <KText variant="h2" color={color} fontFamily={FONTS.semiBold}>
          {formatCurrency(tabValues[key], selectedCurrency)}
        </KText>
      </TouchableOpacity>
    );
  };

  return (
    <View className="px-[5%] py-6">
      <View className="gap-4">
        {/* 🪙 Top Balance Card */}
        <View
          style={{ backgroundColor: card, borderColor: border }}
          className="border py-3 rounded-3xl items-center"
        >
          <KText variant="h2">Total Balance</KText>
          <KText variant="h1" fontFamily={FONTS.semiBold}>
            {/* ${balance.toLocaleString()} */}
            {formatCurrency(balance, selectedCurrency)}
          </KText>
        </View>

        {/* 💰 Tabs */}
        <View className="flex-row justify-between items-center gap-4">
          {renderTab(
            'Expense',
            ICONS.common.ExpenseIcon,
            COLOR_PALETTE.ACCENT.expense,
            'Expense',
          )}
          {renderTab(
            'Income',
            ICONS.common.IncomeIcon,
            COLOR_PALETTE.ACCENT.income,
            'Income',
          )}
          {renderTab(
            'Transfer',
            ICONS.common.TransferIcon,
            COLOR_PALETTE.ACCENT.transfer,
            'Transfer',
          )}
        </View>
      </View>
    </View>
  );
}
