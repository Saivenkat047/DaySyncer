// src/components/ProgressBar.js
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function ProgressBar({ progress = 0, height = 8 }) {
  // clamp progress
  const percent = Math.max(0, Math.min(1, progress));
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: percent,
      duration: 450,
      useNativeDriver: false,
    }).start();
  }, [percent, anim]);

  // interpolate width percent into actual percent string for label and width style
  const widthInterpolated = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const label = `${Math.round(percent * 100)}%`;

  return (
    <View style={styles.container}>
      {/* Row to align progress bar and label side by side */}
      <View style={styles.progressRow}>
        <View style={[styles.track, { height, borderRadius: height / 2 }]}>
          <Animated.View style={[styles.fillWrapper, { width: widthInterpolated, height }]}>
            {/* gradient fill */}
            <LinearGradient
              colors={['#60A5FA', '#7C3AED']} // bluish -> purple
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[StyleSheet.absoluteFill, { borderRadius: height / 2 }]}
            />
            {/* subtle glow */}
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                { opacity: anim.interpolate({ inputRange: [0, 1], outputRange: [0.06, 0.18] }), borderRadius: height / 2 },
              ]}
            />
          </Animated.View>
        </View>

        {/* Label next to the bar */}
        <Text style={styles.labelText}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 15,
  },
  progressRow: {
    flexDirection: 'row',  // Aligns the progress bar and the label horizontally
    justifyContent: 'space-between',  // Optional: Add space between the bar and label if you want
    alignItems: 'center',  // Ensures the label aligns vertically with the bar
  },
  track: {
    backgroundColor: '#0b1220',
    overflow: 'hidden',
    flex: 1,  // Allows the progress bar to take up available space
  },
  fillWrapper: {
    // animated width will control this
    backgroundColor: 'transparent',
  },
  labelText: {
    color: '#E6EEF8',
    fontWeight: '700',
    fontSize: 12,
    marginLeft: 10,  // Add some space between the progress bar and label
  },
});
