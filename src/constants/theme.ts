import { DarkTheme as DTheme } from '@react-navigation/native';
import { COLOR_PALETTE } from './colors';
import { useThemeContext } from '../context/ThemeContext';

export const LightTheme = {
  ...DTheme.colors,
  background: COLOR_PALETTE.LIGHT.background.primary,
  primary: '#ffffff',
  card: COLOR_PALETTE.LIGHT.background.primary,
  text: COLOR_PALETTE.LIGHT.text.default,
  border: COLOR_PALETTE.LIGHT.border.default,
  notification: '#ff0000',
};

export const DarkTheme = {
  ...DTheme.colors,
  background: COLOR_PALETTE.DARK.background.primary,
  primary: '#ffffff',
  card: COLOR_PALETTE.DARK.background.primary,
  text: COLOR_PALETTE.DARK.text.default,
  border: COLOR_PALETTE.DARK.border.default,
  notification: '#ff0000',
};

export const useThemeColors = () => {
  const { isDark } = useThemeContext();
  return {
    background: isDark
      ? COLOR_PALETTE.DARK.background.primary
      : COLOR_PALETTE.LIGHT.background.primary,
    backgroundSecondary: isDark
      ? COLOR_PALETTE.DARK.background.secondary
      : COLOR_PALETTE.LIGHT.background.secondary,
    text: isDark
      ? COLOR_PALETTE.DARK.text.default
      : COLOR_PALETTE.LIGHT.text.default,
    card: isDark
      ? COLOR_PALETTE.DARK.card.primary
      : COLOR_PALETTE.LIGHT.card.primary,
    button: isDark
      ? COLOR_PALETTE.DARK.button.default
      : COLOR_PALETTE.LIGHT.button.default,
    activeButton: isDark
      ? COLOR_PALETTE.DARK.button.active
      : COLOR_PALETTE.LIGHT.button.active,
    icon: isDark
      ? COLOR_PALETTE.DARK.icon.default
      : COLOR_PALETTE.LIGHT.icon.default,
    iconWrapper: isDark
      ? COLOR_PALETTE.DARK.iconWrapper.default
      : COLOR_PALETTE.LIGHT.iconWrapper.default,
    border: isDark
      ? COLOR_PALETTE.DARK.border.default
      : COLOR_PALETTE.LIGHT.border.default,
    accent: COLOR_PALETTE.ACCENT,
  };
};
