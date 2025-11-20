// src/components/UserPanel.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export default function UserPanel({ userName, onSwitchPress, subtitle, small = false }) {
  return (
    <View style={[styles.container, small && styles.small]}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{userName ? userName[0].toUpperCase() : '?'}</Text>
        </View>
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.name} numberOfLines={1}>{userName || 'Guest'}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>

      <TouchableOpacity onPress={onSwitchPress} style={styles.switchBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Ionicons name="caret-down" size={18} color="#60A5FA" />
        <Text style={styles.switchText}>Switch</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  small: { paddingVertical: 4 },
  left: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#0b1220', alignItems:'center', justifyContent:'center' },
  avatarText: { color: '#E6EEF8', fontWeight: '800' },
  name: { color: '#E6EEF8', fontWeight: '700' },
  subtitle: { color: '#9FB4C8', fontSize: 12, marginTop: 2 },
  switchBtn: { flexDirection: 'row', alignItems: 'center' },
  switchText: { color: '#60A5FA', marginLeft: 6, fontWeight: '700' },
});
