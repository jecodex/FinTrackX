import { View, TouchableOpacity, Switch, Image, Alert } from 'react-native';
import React, { useState } from 'react';
import { useThemeColors } from '../../constants/theme';
import KText from '../../components/global/KText';
import { FONTS } from '../../constants/fonts';
import SelectCurrency from '../../components/common/SelectCurrency';
import { useAuth } from '../../context/AuthContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useThemeContext } from '../../context/ThemeContext';
import { ICONS } from '../../constants/assetsPath';
import { backupToGoogleDrive } from '../../helper/googleBackup';

export default function SettingScreen() {
  const { backgroundSecondary, card, border } = useThemeColors();
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const { selectedCurrency } = useCurrency();

  const { user, logout } = useAuth();
  const { toggleTheme, isDark } = useThemeContext();
  const themeText = isDark ? 'Dark Mode' : 'Light Mode';

  const [loading, setLoading] = useState(false);

  const handleBackup = async () => {
    setLoading(true);
    try {
      await backupToGoogleDrive();
      Alert.alert('Backup successful!');
    } catch (err) {
      console.error(err);
      Alert.alert('Backup failed!');
    }
    setLoading(false);
  };

  return (
    <View
      style={{ backgroundColor: backgroundSecondary }}
      className="flex-1 rounded-t-3xl"
    >
      <View className="px-[5%] gap-4 py-6">
        <View
          style={{ backgroundColor: card, borderColor: border }}
          className="border p-4 rounded-xl gap-2"
        >
          <Image
            className="h-14 w-14 rounded-2xl"
            source={{ uri: user?.picture || 'https://via.placeholder.com/150' }}
          />
          <View>
            <KText
              textTransform="capitalize"
              variant="h2"
              fontFamily={FONTS.semiBold}
            >
              {user?.name}
            </KText>
            <KText variant="h3">{user?.email}</KText>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => setShowCurrencyModal(true)}
          style={{ backgroundColor: card }}
          className="p-4 rounded-xl flex-row items-center gap-4"
        >
          <KText variant="h2">{selectedCurrency}</KText>
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            Select Cureency
          </KText>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ backgroundColor: card }}
          className="p-4 rounded-xl flex-row items-center justify-between "
        >
          <View className="flex-row items-center gap-4">
            <ICONS.common.ThemeIcon />
            <KText variant="h2" fontFamily={FONTS.semiBold}>
              {themeText}
            </KText>
          </View>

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
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleBackup}
          style={{ backgroundColor: card }}
          className="p-4 rounded-xl flex-row items-center gap-4"
        >
          <ICONS.common.BackupIcon />
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            {loading ? 'Backing up...' : 'Backup Now'}
          </KText>
        </TouchableOpacity>
      </View>

      <View className="absolute bottom-4 left-0 right-0 px-[4%]">
        <TouchableOpacity
          onPress={() => logout()}
          style={{ borderColor: border }}
          className="border p-3 rounded-full"
        >
          <KText variant="h2" fontFamily={FONTS.semiBold} textAlign="center">
            Logout
          </KText>
        </TouchableOpacity>
      </View>

      <SelectCurrency
        showModal={showCurrencyModal}
        setShowModal={setShowCurrencyModal}
      />
    </View>
  );
}
