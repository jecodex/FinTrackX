import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/home/HomeScreen';
import { COLOR_PALETTE } from '../constants/colors';
import { ICONS } from '../constants/assetsPath';
import AnalysisScreen from '../screens/analysis/AnalysisScreen';
import CategoryScreen from '../screens/category/CategoryScreen';
import { TouchableOpacity, View, StyleSheet, Platform } from 'react-native';
import { navigate } from '../utils/navigate';
import { ROUTES } from '../constants/routes';
import { useThemeColors } from '../constants/theme';
import SettingScreen from '../screens/setting/SettingScreen';
import { useThemeContext } from '../context/ThemeContext';
import KText from '../components/global/KText';
import { FONTS } from '../constants/fonts';

const HeaderRight = () => {
  const { isDark } = useThemeContext();
  const iconBg = isDark ? 'rgba(255, 255, 255, 0.08)' : '#F9FAFB';
  const iconColor = isDark ? COLOR_PALETTE.DARK.text.default : COLOR_PALETTE.LIGHT.text.default;
  
  return (
    <View style={styles.headerRight}>
      <TouchableOpacity 
        onPress={() => navigate(ROUTES.ADD_TRANSCTION)}
        activeOpacity={0.6}
      >
        <View style={[styles.headerIconButton, { backgroundColor: iconBg }]}>
          <ICONS.common.AddTransactionIcon color={iconColor} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const CategoryHeaderRight = () => {
  const { isDark } = useThemeContext();
  const iconBg = isDark ? 'rgba(255, 255, 255, 0.08)' : '#F9FAFB';
  const iconColor = isDark ? COLOR_PALETTE.DARK.text.default : COLOR_PALETTE.LIGHT.text.default;
  
  return (
    <View style={styles.headerRight}>
      <TouchableOpacity 
        onPress={() => navigate(ROUTES.ADD_CATEGORY)}
        activeOpacity={0.6}
      >
        <View style={[styles.headerIconButton, { backgroundColor: iconBg }]}>
          <ICONS.common.AddCategoryIcon color={iconColor} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const TransactionPlaceholder = () => null;

const Tab = createBottomTabNavigator();

export default function HomeBottomTabs() {
  const { text } = useThemeColors();
  const { isDark } = useThemeContext();
  
  const activeColor = '#3B82F6';
  const inactiveColor = isDark ? '#9CA3AF' : '#6B7280';
  const tabBarBg = isDark ? COLOR_PALETTE.DARK.background.primary : '#FFFFFF';
  const borderColor = isDark ? 'rgba(255, 255, 255, 0.1)' : '#F3F4F6';
  
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: tabBarBg,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 28 : 12,
          paddingHorizontal: 8,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: FONTS.medium,
          marginTop: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
        headerStyle: {
          backgroundColor: tabBarBg,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontFamily: FONTS.semiBold,
          color: text,
        },
        headerTitleAlign: 'left',
        headerShadowVisible: false,
      }}
    >
      <Tab.Screen
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) =>
            focused ? (
              <ICONS.tab.HomeFillIcon
                color={color}
                width={size}
                height={size}
              />
            ) : (
              <ICONS.tab.HomeOutlieIcon
                color={color}
                width={size}
                height={size}
              />
            ),
        }}
        name="Home"
        component={HomeScreen}
      />
      <Tab.Screen
        options={{
          headerRight: () => <HeaderRight />,
          tabBarIcon: ({ focused, color, size }) =>
            focused ? (
              <ICONS.tab.AnalysisFillIcon
                color={color}
                width={size}
                height={size}
              />
            ) : (
              <ICONS.tab.AnalysisOutlineIcon
                color={color}
                width={size}
                height={size}
              />
            ),
        }}
        name="Analysis"
        component={AnalysisScreen}
      />
      <Tab.Screen
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) =>
            focused ? (
              <ICONS.common.AddTransactionIcon
                color={color}
                width={size}
                height={size}
              />
            ) : (
              <ICONS.common.AddTransactionIcon
                color={color}
                width={size}
                height={size}
              />
            ),
          tabBarLabel: "Add",
        }}
        name="Transaction"
        component={TransactionPlaceholder}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            navigate(ROUTES.ADD_TRANSCTION);
          },
        }}
      />
      <Tab.Screen
        options={{
          headerRight: () => <CategoryHeaderRight />,
          tabBarIcon: ({ focused, color, size }) =>
            focused ? (
              <ICONS.tab.CategoryFillIcon
                color={color}
                width={size}
                height={size}
              />
            ) : (
              <ICONS.tab.CategoryOutlineIcon
                color={color}
                width={size}
                height={size}
              />
            ),
        }}
        name="Category"
        component={CategoryScreen}
      />
      <Tab.Screen
        options={{
          tabBarIcon: ({ focused, color, size }) =>
            focused ? (
              <ICONS.tab.SettingFillIcon
                color={color}
                width={size}
                height={size}
              />
            ) : (
              <ICONS.tab.SettingOutlineIcon
                color={color}
                width={size}
                height={size}
              />
            ),
        }}
        name="Setting"
        component={SettingScreen}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  headerRight: {
    marginRight: 16,
  },
  headerIconButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerButton: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  centerLabel: {
    fontSize: 11,
    marginTop: 4,
  },
});