import { Switch, View } from 'react-native';
import React from 'react';
import KText from '../../components/global/KText';
import { useThemeContext } from '../../context/ThemeContext';

export default function DashboardScreen() {
  const { toggleTheme, isDark } = useThemeContext();
  const themeText = isDark ? 'Dark Mode' : 'Light Mode';
  return (
    <View className="flex-1">
      <KText>{themeText}</KText>
      <View>
        <Switch
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isDark ? '#f5dd4b' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleTheme}
          value={isDark}
          style={{
            alignSelf: 'center',
          }}
        />
      </View>
    </View>
  );
}
