import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import KModal from '../global/KModal';
import KText from '../global/KText';
import { useThemeColors } from '../../constants/theme';
import { ICONS } from '../../constants/assetsPath';
import { COLOR_PALETTE } from '../../constants/colors';

export default function DeletedPermission({
  showModal,
  setShowModal,
  title,
  description,
  onConfirmDelete,
}: any) {
  const { iconWrapper, accent, border } = useThemeColors();
  const WarningIcon = ICONS.common.WarningIcon;

  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View className="items-center justify-center gap-4 p-2 ">
        {/* Warning Icon */}
        {WarningIcon ? (
          <View
            className="p-4 rounded-full"
            style={{ backgroundColor: iconWrapper }}
          >
            <WarningIcon height={40} width={40} color={accent.danger} />
          </View>
        ) : null}

        {/* Title */}
        <KText variant="h2" textAlign="center">
          {title ? title : 'Delete Item'}
        </KText>

        {/* Subtitle */}
        <KText textAlign="center">{description && description}</KText>

        {/* Buttons */}
        <View className="flex-row justify-around gap-3 w-full mt-6">
          <TouchableOpacity
            onPress={() => setShowModal(false)}
            className="flex-1 flex-row justify-center items-center gap-1 py-3 rounded-full"
            style={{ backgroundColor: border }}
          >
            <ICONS.common.CloseIcon height={18} width={18} />
            <KText textAlign="center">Cancel</KText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              //  setShowModal(false);
              onConfirmDelete && onConfirmDelete();
            }}
            className="flex-1 flex-row justify-center items-center gap-1 py-3 rounded-full"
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
