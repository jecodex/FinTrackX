import { View, TouchableOpacity, TextInput } from 'react-native';
import React from 'react';
import KModal from '../global/KModal';
import KText from '../global/KText';
import { COLOR_PALETTE } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import { ICONS } from '../../constants/assetsPath';
import { useThemeColors } from '../../constants/theme';

export default function GivingPerson({
  showModal,
  setShowModal,
  isGiving,
  setToPerson,
  setFromPerson,
  toPerson,
  fromPerson,
}: any) {
  const { border, text, activeButton } = useThemeColors();
  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View className="flex-row items-center gap-2 ">
        <ICONS.common.UserIcon />
        <KText variant="h2" fontFamily={FONTS.semiBold}>
          {isGiving
            ? 'To (Person you give money to)'
            : 'From (Person you take money from)'}
        </KText>
      </View>
      <View className="my-4">
        <TextInput
          textAlignVertical="top"
          className="border rounded-lg p-4"
          onChangeText={text =>
            isGiving ? setToPerson(text) : setFromPerson(text)
          }
          value={isGiving ? toPerson : fromPerson}
          style={{
            height: 100,
            borderColor: border,
            color: text,
            fontSize: 16,
          }}
          placeholder={
            isGiving ? 'Enter name of receiver' : 'Enter name of giver'
          }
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
