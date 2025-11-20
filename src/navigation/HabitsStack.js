// HabitsStack.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HabitListScreen from '../screens/HabitListScreen';
import HabitDetailScreen from '../screens/HabitDetailScreen';
// import UserSwitcherScreen from '../screens/UserSwitcherScreen';

const Stack = createNativeStackNavigator();

export default function HabitsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HabitsList" component={HabitListScreen} />
      <Stack.Screen name="HabitDetail" component={HabitDetailScreen} />
      {/* <Stack.Screen name="Users" component={UserSwitcherScreen} /> */}
    </Stack.Navigator>
  );
}
