import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function GradientBackground({ children }) {
  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#0f172a", "#0b1220", "#081224"]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}