import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/home/HomeScreen';
import { COLOR_PALETTE } from '../constants/colors';
import { ICONS } from '../constants/assetsPath';
import AnalysisScreen from '../screens/analysis/AnalysisScreen';
import CategoryScreen from '../screens/category/CategoryScreen';
import TransactionScreen from '../screens/transaction/TransactionScreen';
import { TouchableOpacity, View } from 'react-native';
import { navigate } from '../utils/navigate';
import { ROUTES } from '../constants/routes';
import { useThemeColors } from '../constants/theme';
import SettingScreen from '../screens/setting/SettingScreen';

const HeaderRight = () => {
  return (
    <View className="mr-4">
      <TouchableOpacity onPress={() => navigate(ROUTES.ADD_TRANSCTION)}>
        <ICONS.common.AddTransactionIcon />
      </TouchableOpacity>
    </View>
  );
};
const CategoryHeaderRight = () => {
  return (
    <View className="mr-4">
      <TouchableOpacity onPress={() => navigate(ROUTES.ADD_CATEGORY)}>
        <ICONS.common.AddCategoryIcon />
      </TouchableOpacity>
    </View>
  );
};

const Tab = createBottomTabNavigator();
export default function HomeBottomTabs() {
  const { card, icon } = useThemeColors();
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: card,
          height: 70,
        },
        tabBarActiveTintColor: COLOR_PALETTE.LIGHT.icon.active,
        tabBarInactiveTintColor: icon,
        // tabBarShowLabel: false,
        tabBarItemStyle: {
          alignItems: 'center',
          flexDirection: 'row',
        },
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
          headerShadowVisible: false,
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
          headerShadowVisible: false,
          headerRight: () => <HeaderRight />,
          tabBarIcon: ({ focused, color }) =>
            focused ? (
              <ICONS.tab.TransactionOutlineIcon
                color={color}
                width={35}
                height={35}
              />
            ) : (
              <ICONS.tab.TransactionOutlineIcon
                color={color}
                width={35}
                height={35}
              />
            ),
        }}
        name="Transaction"
        component={TransactionScreen}
      />
      <Tab.Screen
        options={{
          headerShadowVisible: false,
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
          headerShadowVisible: false,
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
