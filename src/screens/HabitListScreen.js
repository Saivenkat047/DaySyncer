import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { HabitContext } from '../context/HabitContext';
import HabitCard from '../components/HabitCard';
import FloatingAddButton from '../components/FloatingAddButton';
import GradientBackground from '../components/GradientBackground';

import { Ionicons } from '@react-native-vector-icons/ionicons';

const colors = ['#FFB86B', '#A2FFA6', '#7BB2FF', '#FF7BC0', '#FF7A7A', '#7AE7C7', '#7AB7FF'];

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

export default function HabitListScreen({ navigation }) {
  const { habits, addHabit, toggleToday, userName } = useContext(HabitContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [startDate] = useState(new Date().toISOString().slice(0, 10));
  const [frequency, setFrequency] = useState(30);

  const submit = () => {
    if (!title.trim()) return;
    addHabit({ title, note, color: getRandomColor(), startDate, frequency });
    setTitle('');
    setNote('');
    setModalVisible(false);
  };

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1, padding: 20 }}>
<View style={styles.headerRow}>
  <TouchableOpacity
    onPress={() => navigation.openDrawer()}
    // style={styles.menuButton}
    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
    accessibilityRole="button"
    accessibilityLabel="Open menu"
  >
    <Ionicons name="menu" size={26} color="#E6EEF8" />
  </TouchableOpacity>

  <Text style={styles.header}>My Habits</Text>

  {/* invisible spacer so title stays visually centered */}
  <View style={styles.rightSpacer} />
</View>

        <FlatList
          data={habits}
          keyExtractor={i => i.id}
          contentContainerStyle={{ paddingBottom: 140 }}
          renderItem={({ item }) => (
            <HabitCard
              habit={item}
              onPress={() => navigation.navigate('HabitDetail', { id: item.id })}
              onToggle={() => toggleToday(item.id)}
            />
          )}
        />

        <FloatingAddButton onPress={() => setModalVisible(true)} />

        <Modal visible={modalVisible} animationType="slide" transparent>
          <View style={styles.modalWrap}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>New Habit</Text>
              <TextInput
                placeholder="Title"
                placeholderTextColor="#9FB4C8"
                style={styles.input}
                value={title}
                onChangeText={setTitle}
              />
              <TextInput
                placeholder="Note (optional)"
                placeholderTextColor="#9FB4C8"
                style={[styles.input, { height: 80 }]}
                value={note}
                onChangeText={setNote}
                multiline
              />
              <View style={styles.frequencyRow}>
                {[30, 45, 60].map(d => (
                  <TouchableOpacity
                    key={d}
                    onPress={() => setFrequency(d)}
                    style={[
                      styles.frequencyBtn,
                      frequency === d && styles.frequencyBtnActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.frequencyText,
                        frequency === d && styles.frequencyTextActive,
                      ]}
                    >
                      {d} days
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 12,
                }}
              >
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.btnAlt}
                >
                  <Text style={{ color: '#0b1220' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={submit} style={styles.btnPrimary}>
                  <Text style={{ color: '#0b1220', fontWeight: '700' }}>
                    Add
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
header: {
  fontSize: 22,
  fontWeight: '700',
  color: '#E6EEF8', // color: '#fff', fontSize: 22, fontWeight: '700' 
  // textAlign: 'center',
  // flex: 1,
},
  modalWrap: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#00000055',
  },
  modalCard: {
    backgroundColor: '#0b1220',
    padding: 18,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalTitle: { color: '#E6EEF8', fontSize: 18, fontWeight: '700' },
  input: {
    marginTop: 12,
    backgroundColor: '#071428',
    color: '#E6EEF8',
    padding: 12,
    borderRadius: 12,
  },
  btnPrimary: { backgroundColor: '#E6EEF8', paddingHorizontal: 20, paddingVertical:6, borderRadius: 12 },
  btnAlt: { backgroundColor: '#6e7277ff', paddingHorizontal: 20, paddingVertical:6, borderRadius: 12 },
  frequencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  frequencyBtn: {
    flex: 1,
    backgroundColor: '#152033',
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  frequencyBtnActive: {
    backgroundColor: '#E6EEF8',
  },
  frequencyText: {
    color: '#9FB4C8',
    fontWeight: '600',
  },
  frequencyTextActive: {
    color: '#0b1220',
    fontWeight: '700',
  },
  headerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  // justifyContent: 'space-between',
  gap:12,
  marginBottom: 12,
},
menuButton: {
  width: 44,
  height: 44,
  alignItems: 'center',
  justifyContent: 'center',
  marginLeft: -6, // small nudge to balance spacing visually
},
rightSpacer: {
  width: 44, // same width as menuButton to center title visually
},
});
