// src/components/UserListCompact.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { useContext } from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { HabitContext } from '../context/HabitContext';

export default function UserListCompact({ navigation, onClose }) {
  const { users, userName, setActiveUser, removeUser } = useContext(HabitContext);

  const handleSelect = async (name) => {
    if (!name) return;
    // await switching so list/habits are loaded before we close & navigate
    await setActiveUser(name);
    onClose?.();
    navigation?.navigate?.('HabitsStack', { screen: 'HabitsList' });
  };

  const confirmRemove = (name) => {
    Alert.alert('Remove account', `Delete local data for ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => removeUser(name),
      },
    ]);
  };

  const renderItem = ({ item }) => {
    const active = item === userName;
    return (
      <View style={[styles.row, active && styles.activeRow]}>
        <TouchableOpacity onPress={() => handleSelect(item)} style={{ flex: 1 }}>
          <Text style={[styles.nameText, active && { fontWeight: '800' }]}>{item}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => confirmRemove(item)} style={styles.removeBtn}>
          <Ionicons name="trash" size={14} color="#fff" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.wrap}>
      <FlatList
        data={users}
        keyExtractor={(i) => i}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No accounts yet</Text>}
        style={{ maxHeight: 220 }}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('Users')}
        style={styles.manageBtn}
      >
        <Text style={styles.manageText}>Manage accounts</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 6, borderRadius: 8 },
  activeRow: { backgroundColor: '#071428' },
  nameText: { color: '#E6EEF8' },
  removeBtn: { padding: 6, backgroundColor: '#FF6B6B', borderRadius: 6 },
  empty: { color: '#9FB4C8', padding: 12 },
  manageBtn: { marginTop: 12, padding: 8, borderRadius: 8, backgroundColor: '#0b1220', alignItems: 'center' },
  manageText: { color: '#60A5FA', fontWeight: '700' },
});
