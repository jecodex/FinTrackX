import { View, TouchableOpacity } from 'react-native';
import KText from '../global/KText';
import KModal from '../global/KModal';
import { COLOR_PALETTE, COLORS } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import { ICONS } from '../../constants/assetsPath';
import { useThemeColors } from '../../constants/theme';

type Props = {
  showModal: boolean;
  setShowModal: (val: boolean) => void;
  selectedType: 'Income' | 'Expense' | 'Transfer';
  setSelectedType: (type: 'Income' | 'Expense' | 'Transfer') => void;
};

const transactionTypes = [
  {
    key: 'Income',
    label: 'Income',
    color: COLOR_PALETTE.ACCENT.income,
    Icon: ICONS.common.IncomeIcon,
  },
  {
    key: 'Expense',
    label: 'Expense',
    color: COLOR_PALETTE.ACCENT.expense,
    Icon: ICONS.common.ExpenseIcon,
  },
  {
    key: 'Transfer',
    label: 'Transfer',
    color: COLOR_PALETTE.ACCENT.transfer,
    Icon: ICONS.common.TransferIcon,
  },
] as const;

export default function SelectTransactionType({
  showModal,
  setShowModal,
  selectedType,
  setSelectedType,
}: Props) {
  const handleSelect = (type: 'Income' | 'Expense' | 'Transfer') => {
    setSelectedType(type);
    setShowModal(false);
  };

  const { border, activeButton } = useThemeColors();

  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View className="p-4 gap-4">
        <KText variant="h2" fontFamily={FONTS.semiBold}>
          Select Transaction Type
        </KText>

        <View className="gap-3">
          {transactionTypes.map(({ key, label, color, Icon }) => {
            const isActive = selectedType === key;
            return (
              <TouchableOpacity
                key={key}
                onPress={() => handleSelect(key)}
                activeOpacity={0.8}
                style={{
                  borderColor: isActive ? border : border,
                  backgroundColor: isActive ? activeButton : undefined,
                }}
                className="flex-row items-center justify-between p-4 rounded-2xl border"
              >
                <View className="flex-row items-center gap-3">
                  <Icon color={color} />
                  <KText
                    variant="h3"
                    fontFamily={FONTS.medium}
                    color={
                      isActive ? COLOR_PALETTE.LIGHT.text.white : undefined
                    }
                  >
                    {label}
                  </KText>
                </View>
                {isActive && (
                  <KText
                    color={COLORS.accent.expense}
                    fontFamily={FONTS.semiBold}
                  >
                    ✓
                  </KText>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </KModal>
  );
}
