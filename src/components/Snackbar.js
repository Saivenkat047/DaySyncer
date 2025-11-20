// src/components/Snackbar.js
import React, { useEffect } from 'react';
import { Animated, Text, TouchableOpacity, StyleSheet, View } from 'react-native';

export default function Snackbar({ visible, message, actionLabel, onAction, duration = 5000, onDismiss }) {
  const anim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(anim, { toValue: 1, duration: 250, useNativeDriver: true }).start();
      const t = setTimeout(() => {
        Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => onDismiss && onDismiss());
      }, duration);
      return () => clearTimeout(t);
    } else {
      Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: true }).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.wrap,
        { transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [80, 0] }) }], opacity: anim },
      ]}
      pointerEvents="box-none"
    >
      <View style={styles.card}>
        <Text style={styles.message} numberOfLines={2}>{message}</Text>
        {actionLabel ? (
          <TouchableOpacity style={styles.action} onPress={onAction}>
            <Text style={styles.actionText}>{actionLabel}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    zIndex: 1000,
  },
  card: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    borderWidth: 1,
    borderColor: '#152033',
  },
  message: { color: '#E6EEF8', flex: 1, marginRight: 12 },
  action: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: '#E6EEF8' },
  actionText: { color: '#0b1220', fontWeight: '700' },
});
