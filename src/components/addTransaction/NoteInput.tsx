import { TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import KModal from '../global/KModal';
import { ICONS } from '../../constants/assetsPath';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { useThemeColors } from '../../constants/theme';
import { COLOR_PALETTE } from '../../constants/colors';

export default function NoteInput({
  showModal,
  setShowModal,
  note,
  setNote,
}: any) {
  const { border, text, activeButton } = useThemeColors();
  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View className="flex-row items-center gap-2 ">
        <ICONS.common.NoteIcon />
        <KText variant="h2" fontFamily={FONTS.semiBold}>
          Add Note
        </KText>
      </View>
      <View className="my-4">
        <TextInput
          textAlignVertical="top"
          className="border rounded-lg p-4"
          onChangeText={setNote}
          value={note}
          style={{
            height: 100,
            borderColor: border,
            color: text,
            fontSize: 16,
          }}
          placeholder="Note..."
          placeholderTextColor={text}
          multiline
          numberOfLines={1}
        />
      </View>
      <View className="items-end">
        <TouchableOpacity
          onPress={() => setShowModal(false)}
          style={{ backgroundColor: activeButton }}
          className="py-2 rounded-xl px-4"
        >
          <KText color={COLOR_PALETTE.LIGHT.text.white}>DONE</KText>
        </TouchableOpacity>
      </View>
    </KModal>
  );
}
