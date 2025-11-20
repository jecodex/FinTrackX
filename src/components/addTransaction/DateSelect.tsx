// import KModal from '../global/KModal';
// import KText from '../global/KText';
// import { FONTS } from '../../constants/fonts';
// import { TouchableOpacity, View } from 'react-native';
// import { COLOR_PALETTE } from '../../constants/colors';
// import { DateType } from 'react-native-ui-datepicker';
// import { useThemeColors } from '../../constants/theme';
// import { ICONS } from '../../constants/assetsPath';
// import KDatePicker from '../global/KDatePicker';

// type DateSelectProps = {
//   showModal: boolean;
//   setShowModal: (val: boolean) => void;
//   date: DateType;
//   setDate: (date: DateType) => void;
// };

// export default function DateSelect({
//   showModal,
//   setShowModal,
//   date,
//   setDate,
// }: DateSelectProps) {
//   const { border, activeButton } = useThemeColors();
//   return (
//     <KModal visible={showModal} onClose={() => setShowModal(false)}>
//       <View className="flex-row items-center gap-2 ">
//         <ICONS.common.CalendarIcon />
//         <KText variant="h2" fontFamily={FONTS.semiBold}>
//           Select Date
//         </KText>
//       </View>
//       <View className="mt-4">
//         <KDatePicker date={date} setDate={setDate} />
//       </View>
//       <View className="flex-row justify-between items-center ">
//         <View style={{ borderColor: border }} className="border p-2 rounded-lg">
//           <KText>
//             {date ? new Date(date as any).toLocaleDateString() : ''}
//           </KText>
//         </View>
//         <TouchableOpacity
//           onPress={() => setShowModal(false)}
//           style={{ backgroundColor: activeButton }}
//           className="py-2 rounded-xl px-4"
//         >
//           <KText color={COLOR_PALETTE.LIGHT.text.white}>DONE</KText>
//         </TouchableOpacity>
//       </View>
//     </KModal>
//   );
// }

import KModal from '../global/KModal';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { TouchableOpacity, View } from 'react-native';
import { COLOR_PALETTE } from '../../constants/colors';
import { DateType } from 'react-native-ui-datepicker';
import { useThemeColors } from '../../constants/theme';
import { ICONS } from '../../constants/assetsPath';
import KDatePicker from '../global/KDatePicker';
import React, { useEffect } from 'react';

type DateSelectProps = {
  showModal: boolean;
  setShowModal: (val: boolean) => void;
  date: DateType;
  setDate: (date: DateType) => void;
  hasDefaultDate?: boolean;
};

export default function DateSelect({
  showModal,
  setShowModal,
  date,
  setDate,
  hasDefaultDate = false,
}: DateSelectProps) {
  const { border, activeButton } = useThemeColors();

  useEffect(() => {
    if (showModal) {
      if (hasDefaultDate && !date) {
        setDate(new Date());
      } else if (!hasDefaultDate && date) {
      }
    }
  }, [showModal, date, hasDefaultDate, setDate]);

  const formattedDate =
    date && typeof date !== 'string' && !isNaN(new Date(date as any).getTime())
      ? new Date(date as any).toLocaleDateString()
      : '';

  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      {/* Header */}
      <View className="flex-row items-center gap-2">
        <ICONS.common.CalendarIcon />
        <KText variant="h2" fontFamily={FONTS.semiBold}>
          Select Date
        </KText>
      </View>

      {/* Date Picker */}
      <View className="mt-4">
        <KDatePicker date={date} setDate={setDate} />
      </View>

      {/* Footer */}
      <View className="flex-row justify-between items-center">
        <View
          style={{ borderColor: border }}
          className="border p-2 rounded-lg min-w-[40%]"
        >
          <KText>{formattedDate || 'No date selected'}</KText>
        </View>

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
