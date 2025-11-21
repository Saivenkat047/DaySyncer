import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { HabitProvider } from './src/context/HabitContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { configureNotifications, scheduleDailyReminder } from './src/utils/pushNotifications';

export default function App() {

  useEffect(() => {
    (async () => {
      await configureNotifications();
      // schedule default daily reminder at 20:00
      scheduleDailyReminder({ hour: 18, minute: 29, id: 'daily_reminder', title: 'Habit reminder', message: 'Mark your habit for today' });
    })();
  }, []);
  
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