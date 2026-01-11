import { View, Animated } from 'react-native';
import React, { useEffect, useRef } from 'react';
import KText from '../global/KText';
import LinearGradient from 'react-native-linear-gradient';
import { COLOR_PALETTE } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import { useThemeContext } from '../../context/ThemeContext';
import { useTotals } from '../../helper/useTotals';
import { useCurrency } from '../../context/CurrencyContext';
import { formatCurrency } from '../../utils/formatCurrency';

export default function BalanceCard() {
  const { isDark } = useThemeContext();
  const { income, expense } = useTotals();
  const { selectedCurrency } = useCurrency();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const balance = income - expense;
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.02,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [balance]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <LinearGradient
        colors={
          isDark
            ? COLOR_PALETTE.DARK.gradient.balanceCard
            : COLOR_PALETTE.LIGHT.gradient.balanceCard
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          padding: 24,
          borderRadius: 24,
          overflow: 'hidden',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.15,
          shadowRadius: 20,
          elevation: 8,
        }}
      >
        {/* 🔹 Decorative Background Elements */}
        <View
          style={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: 'rgba(255,255,255,0.08)',
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: -30,
            left: -30,
            width: 150,
            height: 150,
            borderRadius: 75,
            backgroundColor: 'rgba(255,255,255,0.05)',
          }}
        />

        {/* 🔹 Header Section */}
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1,
          }}
        >
          <KText
            color={COLOR_PALETTE.LIGHT.text.white}
            style={{ opacity: 0.9, marginBottom: 8, fontSize: 13 }}
          >
            Total Balance
          </KText>
          <KText
            variant="h1"
            color={COLOR_PALETTE.LIGHT.text.white}
            fontFamily={FONTS.bold}
            style={{ fontSize: 48, letterSpacing: -0.5 }}
          >
            {formatCurrency(balance, selectedCurrency)}
          </KText>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

// 🔹 Reusable Stat Card Component
function StatCard({ icon, label, value, bgColor, labelColor }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: bgColor,
        borderRadius: 16,
        padding: 14,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <View style={{ marginBottom: 8 }}>
        {icon}
      </View>
      <KText
        color={labelColor}
        style={{
          fontSize: 11,
          opacity: 0.85,
          marginBottom: 4,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}
      >
        {label}
      </KText>
      <KText
        fontFamily={FONTS.semiBold}
        color={COLOR_PALETTE.LIGHT.text.white}
        style={{ fontSize: 16, textAlign: 'center' }}
      >
        {value}
      </KText>
    </View>
  );
}