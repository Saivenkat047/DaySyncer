// src/components/HabitCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import ProgressBar from './ProgressBar';

export default function HabitCard({ habit, onPress, onToggle }) {
  const today = new Date().toISOString().slice(0, 10);
  const doneToday = (habit.history || []).includes(today);
  const doneCount = (habit.history || []).length || 0;

  // avoid division by zero
  const freq = habit.frequency && habit.frequency > 0 ? habit.frequency : 30;
  const progress = Math.min(1, doneCount / freq);

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.card, { shadowColor: habit.color }]}>
      <View style={[styles.bar, { backgroundColor: habit.color }]} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>{habit.title}</Text>
          <Text style={styles.streakBadge}>{(habit.streak || 0) + '🔥'}</Text>
        </View>

        <Text style={styles.note} numberOfLines={2}>{habit.note}</Text>

        <ProgressBar progress={progress} />

        <View style={styles.row}>
          <Text style={styles.count}>{doneCount} days</Text>
          {/* <Text style={styles.count}>{habit.streak || 0} streak</Text> */}

          <TouchableOpacity onPress={onToggle} style={styles.iconWrap}>
            <Ionicons name="checkmark-done-circle" size={28} color={doneToday ? habit.color : '#334155'} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    backgroundColor: '#0b1220AA',
    marginVertical: 10,
    paddingRight:10,
    overflow: 'hidden',
    elevation: 6,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
  },
  bar: { width: 8 },
  content: { padding: 16, flex: 1 },
  headerRow: {marginTop: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', color: '#E6EEF8', maxWidth: '80%' },
  streakBadge: { color: '#FDE68A', fontWeight: '700' },
  note: { marginTop: 6, color: '#9FB4C8' },
  row: { marginTop: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  count: { color: '#9FB4C8' },
  iconWrap: { padding: 6 },
});
