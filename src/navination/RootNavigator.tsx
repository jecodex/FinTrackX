// import React from 'react';
// import HomeBottomTabs from './HomeBottomTabs';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { NavigationContainer } from '@react-navigation/native';

// import { navigationRef } from '../utils/navigate';
// import CommonStack from './CommonStack';
// import { useThemeContext } from '../context/ThemeContext';
// import LoginScreen from '../screens/auth/LoginScreen';
// import { useAuth } from '../context/AuthContext';
// import { ActivityIndicator } from 'react-native';

// const Stack = createNativeStackNavigator();
// export default function RootNavigator() {
//   const { theme } = useThemeContext();
//   // const isLogged = false;
//   const { isAuthenticated, isLoading } = useAuth();

//   if (isLoading) {
//     return <ActivityIndicator size="large" />;
//   }
//   return (
//     <NavigationContainer ref={navigationRef} theme={theme}>
//       {isAuthenticated ? (
//         <Stack.Navigator screenOptions={{ animation: 'none' }}>
//           <Stack.Screen
//             options={{ headerShown: false }}
//             name="HomeBottomTabs"
//             component={HomeBottomTabs}
//           />
//           <Stack.Screen
//             options={{ headerShown: false }}
//             name="CommonStack"
//             component={CommonStack}
//           />
//         </Stack.Navigator>
//       ) : (
//         <Stack.Navigator screenOptions={{ animation: 'none' }}>
//           <Stack.Screen
//             options={{ headerShown: false }}
//             name="Login"
//             component={LoginScreen}
//           />
//         </Stack.Navigator>
//       )}
//     </NavigationContainer>
//   );
// }
import React from 'react';
import HomeBottomTabs from './HomeBottomTabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import { navigationRef } from '../utils/navigate';
import CommonStack from './CommonStack';
import { useThemeContext } from '../context/ThemeContext';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { theme } = useThemeContext();

  return (
    <NavigationContainer ref={navigationRef} theme={theme}>
      <Stack.Navigator screenOptions={{ animation: 'none' }}>
        <Stack.Screen
          options={{ headerShown: false }}
          name="HomeBottomTabs"
          component={HomeBottomTabs}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="CommonStack"
          component={CommonStack}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
