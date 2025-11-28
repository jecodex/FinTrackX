import {
  ActivityIndicator,
  TouchableOpacity,
  View,
  Image,
  StyleSheet,
  Linking,
} from 'react-native';
import React, { useState } from 'react';
import KText from '../../components/global/KText';
import { useAuth } from '../../context/AuthContext';
import { authorize } from 'react-native-app-auth';
import { googleConfig } from '../../config/authConfig';
import { useThemeColors } from '../../constants/theme';
import { FONTS } from '../../constants/fonts';
import { COLOR_PALETTE } from '../../constants/colors';

export default function LoginScreen() {
  const [loading, setLoading] = useState<boolean>(false);
  const { login } = useAuth();
  
  const handleGoogleLogin = async (): Promise<void> => {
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

  const handleTermsPress = () => {
    Linking.openURL('https://docs.google.com/document/d/1M-2xZ_I3BV2YkSyzRPHjAlANj877NYjXMXOH2ZzJlqE/edit?usp=sharing'); // আপনার Terms URL এখানে দিন
  };

  const handlePrivacyPress = () => {
    Linking.openURL('https://docs.google.com/document/d/1seJOaPVRZVojSIgmpILkvL7BEVfen2cnZJW3o1p8Oyo/edit?usp=sharing'); // আপনার Privacy Policy URL এখানে দিন
  };

  const { activeButton } = useThemeColors();

  return (
    <View className="flex-1 bg-white">
      {/* Main Content - Centered */}
      <View className="flex-1 justify-center items-center px-8">
        {/* Logo */}
        <View className="mb-12">
          <Image
            source={require('../../assets/icons/logo.png')}
            className="h-28 w-28 rounded-3xl"
            resizeMode="contain"
          />
        </View>

        {/* Welcome Text */}
        <View className="mb-6">
          <KText
            variant="title"
            textAlign="center"
            fontFamily={FONTS.bold}
            style={{ fontSize: 32, marginBottom: 8 }}
          >
            Welcome to FinTrack
          </KText>
          <KText
            variant="h3"
            textAlign="center"
            fontFamily={FONTS.regular}
            style={{
              fontSize: 15,
              color: COLOR_PALETTE.LIGHT.text.default,
              opacity: 0.6,
            }}
          >
            Manage your finances with ease
          </KText>
        </View>
      </View>

      {/* Bottom Button Section */}
      <View className="px-6 pb-10">
        {/* Google Sign In Button */}
        <TouchableOpacity
          onPress={handleGoogleLogin}
          className="rounded-full mb-4"
          style={[
            styles.buttonShadow,
            { backgroundColor: activeButton }
          ]}
          disabled={loading}
          activeOpacity={0.85}
        >
          <View className="px-6 py-4 flex-row items-center justify-center">
            {loading ? (
              <ActivityIndicator color={COLOR_PALETTE.LIGHT.text.white} size="small" />
            ) : (
              <>
                <View className="h-6 w-6 rounded-full bg-white items-center justify-center mr-3">
                  <KText style={{ fontSize: 12, fontWeight: '700'  }} >G</KText>
                </View>
                <KText
                  variant="h2"
                  fontFamily={FONTS.semiBold}
                  color={COLOR_PALETTE.LIGHT.text.white}
                  style={{ fontSize: 16 }}
                >
                  Continue with Google
                </KText>
              </>
            )}
          </View>
        </TouchableOpacity>

        {/* Terms Text with Links */}
        <View className="flex-row justify-center items-center px-4 flex-wrap">
          <KText
            variant="h5"
            textAlign="center"
            fontFamily={FONTS.regular}
            style={{
              color: COLOR_PALETTE.LIGHT.text.default,
              fontSize: 11,
              opacity: 0.5,
            }}
          >
            By continuing, you agree to our{' '}
          </KText>
          <TouchableOpacity onPress={handleTermsPress} activeOpacity={0.7}>
            <KText
              variant="h5"
              fontFamily={FONTS.semiBold}
              style={{
                color: activeButton,
                fontSize: 11,
                textDecorationLine: 'underline',
              }}
            >
              Terms
            </KText>
          </TouchableOpacity>
          <KText
            variant="h5"
            fontFamily={FONTS.regular}
            style={{
              color: COLOR_PALETTE.LIGHT.text.default,
              fontSize: 11,
              opacity: 0.5,
            }}
          >
            {' & '}
          </KText>
          <TouchableOpacity onPress={handlePrivacyPress} activeOpacity={0.7}>
            <KText
              variant="h5"
              fontFamily={FONTS.semiBold}
              style={{
                color: activeButton,
                fontSize: 11,
                textDecorationLine: 'underline',
              }}
            >
              Privacy Policy
            </KText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonShadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});