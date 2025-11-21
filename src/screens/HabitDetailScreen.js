// src/screens/HabitDetailScreen.js
import React, { useContext, useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { HabitContext } from '../context/HabitContext';
import GradientBackground from '../components/GradientBackground';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import LineChartComponent from '../components/LineChartComponent';
import Snackbar from '../components/Snackbar';
import BannerAds from '../ads/BannerAds';
function simpleCalendarData(completions = [], start, goal = 30) {
  // returns an array of days starting from `start` for `goal` days
  const result = [];
  if (!start) {
    // fallback: 30 days ending today
    const today = new Date();
    const fallbackStart = new Date(today);
    fallbackStart.setDate(today.getDate() - (goal - 1));
    start = fallbackStart.toISOString().slice(0, 10);
  }

  for (let i = 0; i < goal; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const key = `${yyyy}-${mm}-${dd}`;
    result.push({ id: i + 1, key, completed: (completions || []).includes(key) });
  }
  return result;
}

export default function HabitDetailScreen({ route, navigation }) {
  const [activeSub, setActiveSub] = useState(1);

  const { id } = route.params;
  const { habits, toggleToday, deleteHabit, resetHabit, editHabit } = useContext(HabitContext);
  const habit = habits.find((h) => h.id === id) || {};

  // provide safe defaults
  const startDate = habit.startDate || new Date().toISOString().slice(0, 10);
  const frequency = habit.frequency || 30; // goal length (days) to render

  const calendar = simpleCalendarData(habit.history || [], startDate, frequency);

  const today = new Date().toISOString().slice(0, 10);
  const doneToday = (habit.history || []).includes(today);

  const difference = habit.startDate !== today;
  
// ref to store last reset snapshot
const lastResetRef = React.useRef(null);

// snackbar state
const [snackVisible, setSnackVisible] = React.useState(false);

  const toggleContent = (sub) => {
    if (activeSub === sub) {
      setActiveSub(null); // Hide both if clicked on the active sub
    } else {
      setActiveSub(sub); // Show the clicked sub
    }
  };

  const confirmReset = () => {
    Alert.alert(
      'Reset habit',
      'Resetting will clear progress and start this habit from today. This keeps the habit settings (name, color, frequency). Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            // store snapshot for undo
            lastResetRef.current = habit ? { ...habit, history: [...(habit.history || [])], startDate: habit.startDate, streak: habit.streak } : null;
  
            // perform reset
            resetHabit(habit.id);
  
            // show snackbar with Undo
            setSnackVisible(true);
          },
        },
      ],
    );
  };

  // undo handler
const handleUndo = () => {
  const old = lastResetRef.current;
  if (!old) return;
  // restore using editHabit: keep id same but restore fields
  const { id: _id, title, note, color, frequency, startDate, history, streak, longestStreak } = old;

  editHabit(_id, {
    title,
    note,
    color,
    frequency,
    startDate,
    history,
    streak,
    longestStreak,
  });

  // hide snackbar and clear ref
  setSnackVisible(false);
  lastResetRef.current = null;
};

// hide snackbar after dismiss
const handleSnackDismiss = () => {
  setSnackVisible(false);
  // we could clear lastResetRef here or keep it for longer undo window; clearing keeps behavior simple
  lastResetRef.current = null;
};

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 12 }}>
            <Ionicons name="chevron-back" size={28} color="#E6EEF8" />
          </TouchableOpacity>
          <View style={[styles.card, { borderColor: habit.color || '#FFF' }]}>
            <Text style={styles.title}>{habit.title || 'Untitled'}</Text>
            <Text style={styles.note}>{habit.note || ''}</Text>

            <View style={{ marginTop: 20 }}>
              <TouchableOpacity
                onPress={() => toggleToday(habit.id)}
                style={styles.toggleBtn}
                disabled={!habit.id}
              >
                <Text style={{ fontWeight: '700' }}>{doneToday ? 'Mark undone' : 'Mark done for today'}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.container}>
              <TouchableOpacity style={styles.subHeader} onPress={() => toggleContent(1)}>
                <Text style={{ color: '#E6EEF8', fontWeight: '700' }}>Calendar</Text>
                <Text style={{ color: '#9FB4C8' }}>{activeSub === 1 ? 
            <Ionicons name="chevron-down-outline" size={10} color="#E6EEF8" /> : 
            <Ionicons name="caret-forward-outline" size={10} color="#E6EEF8" />
            }</Text>
              </TouchableOpacity>

              {activeSub === 1 && (
                <View style={{ marginTop: 18 }}>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                    {calendar.map((cell) => (
                      <View
                        key={cell.key}
                        style={{
                          width: 28,
                          height: 28,
                          margin: 4,
                          borderRadius: 4,
                          backgroundColor: cell.completed ? '#4caf50' : '#1b2735',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <Text style={{ fontSize: 10, color: cell.completed ? '#fff' : '#9FB4C8' }}>{cell.id}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              <TouchableOpacity style={styles.subHeader} onPress={() => toggleContent(2)}>
                <Text style={{ color: '#E6EEF8', fontWeight: '700' }}>Chart</Text>
                <Text style={{ color: '#9FB4C8' }}>{activeSub === 2 ? 
            <Ionicons name="chevron-down-outline" size={10} color="#E6EEF8" /> : 
            <Ionicons name="caret-forward-outline" size={10} color="#E6EEF8" />
            }</Text>
              </TouchableOpacity>

              {activeSub === 2 && (difference ? <LineChartComponent data={habit.history || []} startDate={habit.startDate} />
              :
              <Text style={styles.note}>Complete your habit for a few days to reveal your progress chart!</Text>)}
            </View>

<View style={{ marginTop: 28, flexDirection: 'row', justifyContent: 'space-between' }}>
  <TouchableOpacity
    onPress={() => {
      confirmReset();
    }}
    style={[styles.resetBtn]}
  >
    <Text style={{ color: '#fff' }}>Reset</Text>
  </TouchableOpacity>

  <View style={{ width: 12 }} />

  <TouchableOpacity
    onPress={() => {
      deleteHabit(habit.id);
      navigation.goBack();
    }}
    style={styles.dangerBtn}
  >
    <Text style={{ color: '#fff' }}>Delete</Text>
  </TouchableOpacity>

  <View style={{ width: 12 }} />

  <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.goBack()}>
    <Text style={{ color: '#0b1220' }}>Close</Text>
  </TouchableOpacity>
</View>

          </View>
        </ScrollView>
        <Snackbar
  visible={snackVisible}
  message="Habit reset. You can undo to restore progress."
  actionLabel="Undo"
  onAction={handleUndo}
  duration={5000}
  onDismiss={handleSnackDismiss}
/>
<BannerAds/>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 18,
    backgroundColor: '#071428',
    borderWidth: 1,
    borderColor: '#334155',
    elevation: 6,
  },
  title: { fontSize: 26, fontWeight: '800', color: '#E6EEF8' },
  note: { color: '#9FB4C8', marginTop: 8 },
  toggleBtn: { backgroundColor: '#E6EEF8', padding: 12, borderRadius: 12, alignItems: 'center' },
  historyRow: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#0f172a' },
  dangerBtn: { backgroundColor: '#FF6B6B', padding: 12, borderRadius: 12, alignItems: 'center', flex: 1 },
  secondaryBtn: { backgroundColor: '#E6EEF8', padding: 12, borderRadius: 12, alignItems: 'center', flex: 1 },
  container: {
    paddingTop: 20,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  resetBtn: { backgroundColor: '#F59E0B', padding: 12, borderRadius: 12, alignItems: 'center', flex: 1 },
});
