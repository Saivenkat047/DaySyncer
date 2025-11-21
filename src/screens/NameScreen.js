// src/screens/NameScreen.js
import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { HabitContext } from '../context/HabitContext';
import GradientBackground from '../components/GradientBackground';

export default function NameScreen({ navigation }) {
  const { addUser } = useContext(HabitContext);
  const [name, setName] = useState('');

  const submit = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    await addUser(trimmed);
    // After addUser sets active user, navigate to List (safe to replace)
    navigation.replace('Main');
  };

  return (
    <GradientBackground>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.wrap}>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome 👋</Text>
          <Text style={styles.subtitle}>What's your name? We'll keep your habits private to this device.</Text>

          <TextInput
            style={styles.input}
            placeholder="Type your name"
            placeholderTextColor="#9FB4C8"
            value={name}
            onChangeText={setName}
            returnKeyType="done"
            onSubmitEditing={submit}
          />

          <TouchableOpacity style={styles.btn} onPress={submit}>
            <Text style={styles.btnText}>Start</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#071428', padding: 24, borderRadius: 16, elevation: 8 },
  title: { fontSize: 28, fontWeight: '800', color: '#E6EEF8', marginBottom: 8 },
  subtitle: { color: '#9FB4C8', marginBottom: 16 },
  input: { backgroundColor: '#0b1220', color: '#E6EEF8', padding: 12, borderRadius: 12, marginBottom: 12 },
  btn: { backgroundColor: '#E6EEF8', padding: 12, borderRadius: 12, alignItems: 'center' },
  btnText: { fontWeight: '700', color: '#0b1220' },
});
