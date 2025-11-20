import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { HabitProvider } from './src/context/HabitContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <HabitProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </HabitProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}