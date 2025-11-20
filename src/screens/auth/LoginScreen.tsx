import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import KText from '../../components/global/KText';
import { useAuth } from '../../context/AuthContext';
import { authorize } from 'react-native-app-auth';
import { googleConfig } from '../../config/authConfig';
import { useThemeColors } from '../../constants/theme';
import { FONTS } from '../../constants/fonts';
import { COLOR_PALETTE } from '../../constants/colors';

export default function LoginScreen() {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const authState = await authorize(googleConfig);
      const response = await fetch(
        'https://www.googleapis.com/oauth2/v3/userinfo',
        {
          headers: { Authorization: `Bearer ${authState.accessToken}` },
        },
      );

      const userInfo = await response.json();

      const userData = {
        name: userInfo.name,
        email: userInfo.email,
        picture: userInfo.picture,
      };

      login(authState.accessToken, userData);
      setLoading(false);
    } catch (error) {
      console.error('Google login failed:', error);
      setLoading(false);
    }
  };

  const { activeButton } = useThemeColors();
  return (
    <View className="flex-1">
      <View className="flex-1 justify-center items-center gap-4">
        <View className="h-14 w-14 rounded-2xl bg-slate-400" />
        <View>
          <KText variant="title" textAlign="center">
            Welcome
          </KText>
          <KText variant="title" textAlign="center">
            to FinTrack
          </KText>
        </View>
      </View>
      <View className="absolute bottom-12 left-4 right-4">
        <TouchableOpacity
          onPress={handleGoogleLogin}
          className="px-6 py-4 rounded-full"
          style={{ backgroundColor: activeButton }}
          disabled={loading}
        >
          <KText
            variant="h2"
            textAlign="center"
            fontFamily={FONTS.semiBold}
            color={COLOR_PALETTE.LIGHT.text.white}
          >
            {loading ? <ActivityIndicator /> : 'Continue with Google'}
          </KText>
        </TouchableOpacity>
      </View>
    </View>
  );
}
