import React, { createContext, useContext, useState } from 'react';
import { DefaultTheme, Theme } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { DarkTheme, LightTheme } from '../constants/theme';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { MMKV } from 'react-native-mmkv';

// MMKV storage instance
const storage = new MMKV();

const ThemeContext = createContext({
  theme: DefaultTheme,
  toggleTheme: () => {},
  isDark: false,
});

export const useThemeContext = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const savedTheme = storage.getString(STORAGE_KEYS.APP_THEME);
  const [isDark, setIsDark] = useState(savedTheme === 'dark');

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    storage.set(STORAGE_KEYS.APP_THEME, newIsDark ? 'dark' : 'light'); // instant save
  };

  const theme: Theme = {
    ...DefaultTheme,
    dark: isDark,
    colors: isDark ? DarkTheme : LightTheme,
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
      <StatusBar
        backgroundColor={theme.colors.background}
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />
      {children}
    </ThemeContext.Provider>
  );
};
