import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import KModal from '../global/KModal';
import { ICONS } from '../../constants/assetsPath';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { useThemeColors } from '../../constants/theme';
import { COLOR_PALETTE } from '../../constants/colors';
import { navigate } from '../../utils/navigate';
import { ROUTES } from '../../constants/routes';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCurrency } from '../../context/CurrencyContext';

export default function TransactionModal({
  showModal,
  setShowModal,
  selectedTransactions,
  setShowDeletedPermissionModal,
}: any) {
  const { border, accent } = useThemeColors();
  const { selectedCurrency } = useCurrency();
  if (!selectedTransactions) return null;

  const {
    title,
    amount,
    note,
    date,
    type,
    category_name,
    category_icon,
    is_giving,
    from_person,
    to_person,
    return_date,
  } = selectedTransactions;

  const IconComponent =
    ICONS.category[category_icon as keyof typeof ICONS.category];
  const formattedDate = new Date(date).toLocaleDateString();
  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View className="gap-3">
        <View className="justify-center items-center gap-2">
          {IconComponent ? <IconComponent height={40} width={40} /> : null}
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            {title}
          </KText>
          {note ? (
            <KText variant="h3" textAlign="center">
              {note}
            </KText>
          ) : null}
        </View>

        <View className="flex-row items-center justify-between">
          <KText fontFamily={FONTS.semiBold}>Amount: </KText>
          <KText>{formatCurrency(amount, selectedCurrency)}</KText>
        </View>

        <View className="flex-row items-center justify-between">
          <KText fontFamily={FONTS.semiBold}>Type: </KText>
          <KText>{type}</KText>
        </View>

        <View className="flex-row items-center justify-between">
          <KText fontFamily={FONTS.semiBold}>Category: </KText>
          <KText>{category_name}</KText>
        </View>

        {type === 'Transfer' ? (
          <>
            <View className="flex-row items-center justify-between">
              <KText fontFamily={FONTS.semiBold}>
                {is_giving ? 'To Person: ' : 'From Person: '}
              </KText>
              <KText>{is_giving ? to_person : from_person}</KText>
            </View>
            {return_date ? (
              <View className="flex-row items-center justify-between">
                <KText fontFamily={FONTS.semiBold}>Return Date: </KText>
                <KText>{new Date(return_date).toLocaleDateString()}</KText>
              </View>
            ) : null}
          </>
        ) : null}

        <View className="flex-row items-center justify-between">
          <KText fontFamily={FONTS.semiBold}>Date: </KText>
          <KText>{formattedDate}</KText>
        </View>

        {/* Action Buttons */}
        <View className="flex-row justify-around gap-3 mt-4 px-4 pb-2">
          <TouchableOpacity
            onPress={() => {
              navigate(ROUTES.ADD_TRANSCTION, {
                transactionItem: selectedTransactions,
              });
              setShowModal(false);
            }}
            className="flex-1 flex-row justify-center items-center gap-1  py-3 rounded-full"
            style={{ backgroundColor: border }}
          >
            <ICONS.common.EditIcon height={18} width={18} />
            <KText textAlign="center">Update</KText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setShowModal(false);
              setShowDeletedPermissionModal(true);
            }}
            className="flex-1 flex-row justify-center items-center gap-1  py-3 rounded-full"
            style={{ backgroundColor: accent.danger }}
          >
            <ICONS.common.DeletedIcon
              height={18}
              width={18}
              color={COLOR_PALETTE.LIGHT.text.white}
            />
            <KText color={COLOR_PALETTE.LIGHT.text.white}>Delete</KText>
          </TouchableOpacity>
        </View>
      </View>
    </KModal>
  );
}
