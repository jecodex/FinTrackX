import React from 'react';
import DateTimePicker, { useDefaultStyles } from 'react-native-ui-datepicker';
import { useThemeColors } from '../../constants/theme';
import { COLOR_PALETTE, COLORS } from '../../constants/colors';

export default function KDatePicker({ date, setDate }: any) {
  const defaultStyles = useDefaultStyles();
  const { text } = useThemeColors();
  return (
    <DateTimePicker
      mode="single"
      date={date || new Date()}
      onChange={({ date }) => setDate(date)}
      styles={{
        ...defaultStyles,
        day_label: { color: text },
        selected_label: { color: COLOR_PALETTE.LIGHT.text.white },
        selected: {
          backgroundColor: COLOR_PALETTE.LIGHT.button.active,
          borderRadius: '100%',
        },
        today: {
          backgroundColor: COLORS.background.secondary,
          borderWidth: 1,
          borderColor: COLORS.button.active,
          borderRadius: '100%',
        },
        today_label: { color: text },
        button_next_image: { tintColor: text },
        button_prev_image: { tintColor: text },
        weekday_label: { color: text },
        month_selector_label: { color: text },
        year_selector_label: { color: text },
      }}
    />
  );
}
