// Basket.js (fixed - no ctx usage)
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function Basket({ basketX, basketWidth, basketY, screenWidth = SCREEN_WIDTH }) {
  const BASKET_W = 100;
  const halfW = BASKET_W / 2;

  // left position of basket (worklet shared value)
  const left = useSharedValue((screenWidth - BASKET_W) / 2);
  // saved left at gesture start (replaces ctx.startLeft)
  const startLeft = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    basketX.value = left.value + halfW; // publish center X
    basketWidth.value = BASKET_W;
    basketY.value = SCREEN_HEIGHT - 140;
    return {
      transform: [{ translateX: left.value }],
    };
  });

  const clamp = (v, min, max) => {
    'worklet';
    return Math.min(Math.max(v, min), max);
  };

  const pan = Gesture.Pan()
    .onStart(() => {
      // store current left into startLeft (worklet-safe)
      startLeft.value = left.value;
    })
    .onUpdate((event) => {
      // compute proposed using startLeft + translation (no accumulation)
      const proposed = startLeft.value + event.translationX;
      const minLeft = 8;
      const maxLeft = Math.max(8, screenWidth - BASKET_W - 8);
      left.value = clamp(proposed, minLeft, maxLeft);
    })
    .onEnd(() => {
      const minLeft = 8;
      const maxLeft = Math.max(8, screenWidth - BASKET_W - 8);
      left.value = withSpring(clamp(left.value, minLeft, maxLeft));
    });

  return (
    <GestureHandlerRootView style={styles.container}>
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.basket, animatedStyle]}>
          <View style={styles.inner} />
        </Animated.View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    // backgroundColor:'red',
    bottom: 60,
    left: 0,
    right: 0,
    height: 120,
    alignItems: 'flex-start',
  },
  basket: {
    width: 100,
    height: 50,
    backgroundColor: '#626161ff',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inner: {
    // width: 100,
    height: 10,
    backgroundColor: 'tomato',
    borderRadius: 6,
  },
});
