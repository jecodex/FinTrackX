import { View } from 'react-native';
import React from 'react';
import KText from '../global/KText';
import { useAuth } from '../../context/AuthContext';

export default function HomeHeader() {
  const { user } = useAuth();
  return (
    <View className="h-20 px-[5%] flex-row justify-between items-center">
      <View>
        <KText variant="title">Hi, Welcome Back</KText>
        <KText textTransform="capitalize">{user?.name}</KText>
      </View>
    </View>
  );
}
