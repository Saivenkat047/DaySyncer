import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  cancelAnimation,
  runOnJS,
  useDerivedValue,
} from 'react-native-reanimated';

export default function Ball({
  id,
  startX,
  size,
  duration,
  screenHeight,
  basketX,
  basketWidth,
  basketY,
  onCatch,
  onMiss,
}) {
  // shared values for animation
  const translateY = useSharedValue(-size);
  const translateX = useSharedValue(startX - size / 2); // left coordinate

  // mark caught so we don't double call
  const caught = useSharedValue(false);

  // animated style
  const style = useAnimatedStyle(() => {
    return {
      position: 'absolute',
      left: translateX.value,
      top: translateY.value,
      width: size,
      height: size,
      borderRadius: size / 2,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'dodgerblue',
    };
  });

  // derived value: check for collisions as it moves
  useDerivedValue(() => {
    // approximate ball center coords
    const ballCenterX = translateX.value + size / 2;
    const ballCenterY = translateY.value + size / 2;

    // read basket state (worklet-to-worklet)
    const bCenterX = basketX.value;
    const bWidth = basketWidth.value;
    const bY = basketY.value;

    // horizontal overlap test
    const halfB = bWidth / 2;
    const withinX = ballCenterX >= (bCenterX - halfB) && ballCenterX <= (bCenterX + halfB);

    // vertical threshold: when ball reaches near the basket top region
    // adjust tolerance as needed
    const catchZoneY = bY - 20;

    if (!caught.value && withinX && ballCenterY + (size * 0.3) >= catchZoneY && ballCenterY <= bY + 40) {
      caught.value = true;
      // cancel falling animation and notify JS
      cancelAnimation(translateY);
      runOnJS(onCatch)(id);
    }
  });

  useEffect(() => {
    // start fall animation; onComplete -> missed
    translateY.value = withTiming(screenHeight + size, { duration }, (finished) => {
      if (finished && !caught.value) {
        // ball reached bottom without being caught
        runOnJS(onMiss)(id);
      }
    });

    // cleanup in case component unmounts
    return () => {
      cancelAnimation(translateY);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Animated.View style={style} />;
}
