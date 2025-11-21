// src/screens/UserSwitcherScreen.js
import React, { useContext, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, Alert } from 'react-native';
import { HabitContext } from '../context/HabitContext';
import GradientBackground from '../components/GradientBackground';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export default function UserSwitcherScreen({ navigation }) {
  const { users, userName, setActiveUser, addUser, removeUser } = useContext(HabitContext);
  const [newName, setNewName] = useState('');

  const onAdd = async () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    await addUser(trimmed);
    setNewName('');
    navigation.goBack();
  };

  const onRemove = (name) => {
    if (name === userName) {
      Alert.alert('Remove user', `Remove ${name}? This will delete their local habits and switch accounts.`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await removeUser(name);
          },
        },
      ]);
    } else {
      Alert.alert('Remove user', `Remove ${name}? This will delete their local habits.`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await removeUser(name);
          },
        },
      ]);
    }
  };

  return (
    <GradientBackground>
      <View style={{ flex: 1, padding: 20 }}>
        <Text style={styles.header}>Accounts</Text>

        <FlatList
          data={users}
          keyExtractor={(i) => i}
          renderItem={({ item }) => {
            const active = item === userName;
            return (
              <View style={[styles.row, active && styles.activeRow]}>
                <TouchableOpacity onPress={() => {
                    setActiveUser(item)
                    navigation.goBack()
                    }} style={{ flex: 1 }}>
                  <Text style={[styles.nameText, active && { fontWeight: '800' }]}>{item}</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onRemove(item)} style={styles.removeBtn}>
                  <Ionicons name="trash" size={18} color="#fff" />
                </TouchableOpacity>
              </View>
            );
          }}
          ListEmptyComponent={<Text style={{ color: '#9FB4C8' }}>No accounts yet</Text>}
        />

        <View style={{ marginTop: 20 }}>
          <Text style={{ color: '#9FB4C8', marginBottom: 8, fontWeight:'bold' }}>Add new account</Text>
          <TextInput
            value={newName}
            onChangeText={setNewName}
            placeholder="New username"
            placeholderTextColor="#9FB4C8"
            style={styles.input}
          />
          <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
            <Text style={{ fontWeight: '700' }}>Create & Switch</Text>
          </TouchableOpacity>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 28, fontWeight: '800', color: '#E6EEF8', marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 12, backgroundColor: '#071428', marginBottom: 10 },
  activeRow: { borderWidth: 1, borderColor: '#E6EEF8' },
  nameText: { color: '#E6EEF8', fontSize: 16 },
  removeBtn: { marginLeft: 12, padding: 2, backgroundColor: '#FF6B6B', borderRadius: 9 },
  input: { backgroundColor: '#0b1220', color: '#E6EEF8', padding: 12, borderRadius: 12, borderWidth:1 },
  addBtn: { marginTop: 8, backgroundColor: '#E6EEF8', padding: 12, borderRadius: 12, alignItems: 'center' },
});
