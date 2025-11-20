import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NotificationScreen from '../screens/notification/NotificationScreen';
import AnalysisByDateScreen from '../screens/analysis/AnalysisByDateScreen';
import AddTransactionScreen from '../screens/addTransaction/AddTransactionScreen';
import AddCategoryScreen from '../screens/category/AddCategoryScreen';

const Stack = createNativeStackNavigator();
export default function CommonStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShadowVisible: false,
        }}
        name="Notification"
        component={NotificationScreen}
      />
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          title: 'Calender',
        }}
        name="AnalysisByDate"
        component={AnalysisByDateScreen}
      />
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          title: 'Add New Transaction',
        }}
        name="AddTransaction"
        component={AddTransactionScreen}
      />
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          title: 'Add New Category',
        }}
        name="AddCategory"
        component={AddCategoryScreen}
      />
    </Stack.Navigator>
  );
}
