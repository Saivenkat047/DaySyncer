// AppNavigator.js
import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NameScreen from '../screens/NameScreen';
import MainDrawer from './MainDrawer';
import { HabitContext } from '../context/HabitContext';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { isReady, userName } = useContext(HabitContext);

  if (!isReady) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {userName ? (
        <Stack.Screen name="Main" component={MainDrawer} />
      ) : (
        <>
          <Stack.Screen name="Name" component={NameScreen} />
          <Stack.Screen name="Main" component={MainDrawer} />
        </>
      )}
    </Stack.Navigator>
  );
}
