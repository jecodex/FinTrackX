import { View } from 'react-native';
import React from 'react';
import DateTimePicker, { useDefaultStyles } from 'react-native-ui-datepicker';
import { COLORS } from '../../constants/colors';

export default function KDateTimePicker({ selected, setSelected }: any) {
  const defaultStyles = useDefaultStyles();
  return (
    <View>
      <DateTimePicker
        mode="single"
        date={selected}
        onChange={({ date }) => setSelected(date)}
        styles={{
          ...defaultStyles,
          day_label: { color: 'black' },
          selected_label: { color: 'white' },
          selected: {
            backgroundColor: COLORS.button.active,
            borderRadius: '100%',
          },
          today: {
            backgroundColor: COLORS.background.secondary,
            borderWidth: 1,
            borderColor: COLORS.button.active,
            borderRadius: '100%',
          },
          today_label: { color: 'black' },
          button_next_image: { tintColor: COLORS.text.default },
          button_prev_image: { tintColor: COLORS.text.default },
          weekday_label: { color: COLORS.text.default },
          month_selector_label: { color: COLORS.text.default },
          year_selector_label: { color: COLORS.text.default },
        }}
      />
    </View>
  );
}
