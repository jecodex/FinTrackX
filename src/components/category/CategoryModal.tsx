import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import KModal from '../global/KModal';
import { ICONS } from '../../constants/assetsPath';
import KText from '../global/KText';
import { useThemeColors } from '../../constants/theme';
import { COLOR_PALETTE } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import { navigate } from '../../utils/navigate';
import { ROUTES } from '../../constants/routes';

export default function CategoryModal({
  showModal,
  setShowModal,
  setShowDeletedPermissionModal,
  category,
}: any) {
  const { accent, border } = useThemeColors();
  if (!category) return null;

  const IconComponent =
    ICONS.category[category.icon as keyof typeof ICONS.category];

  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View className="gap-3">
        <View className="justify-center items-center gap-2">
          {IconComponent ? (
            <IconComponent height={40} width={40} />
          ) : (
            <Text>No Icon</Text>
          )}
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            {category.name}
          </KText>
        </View>
        {/* Action Buttons */}
        <View className="flex-row justify-around gap-3 mt-4 px-4 pb-2">
          <TouchableOpacity
            onPress={() => {
              navigate(ROUTES.ADD_CATEGORY, { category: category });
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
