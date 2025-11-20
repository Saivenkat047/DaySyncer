This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.


# HabitTrackerApp (React Native — Bare)

This repository contains a clean, stylish bare React Native habit tracker app using `useContext` for state management and React Navigation for screens.

---

## Project structure

```
HabitTrackerApp/
├─ android/
├─ ios/
├─ index.js
├─ App.js
├─ package.json
├─ babel.config.js
├─ /src/
│  ├─ /assets/
│  │  └─ placeholder.png
│  ├─ /components/
│  │  ├─ HabitCard.js
│  │  ├─ FloatingAddButton.js
│  │  └─ GradientBackground.js
│  ├─ /context/
│  │  └─ HabitContext.js
│  ├─ /navigation/
│  │  └─ AppNavigator.js
│  ├─ /screens/
│  │  ├─ HabitListScreen.js
│  │  └─ HabitDetailScreen.js
│  └─ /utils/
│     └─ storage.js
└─ README.md
```

---

## Installation & native deps (bare workflow)

Run these from project root:

```bash
# create project (if you haven't already)
npx react-native init HabitTrackerApp --version 0.72.0
cd HabitTrackerApp

# install libraries
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-gesture-handler react-native-reanimated react-native-screens react-native-safe-area-context @react-native-community/masked-view
npm install react-native-linear-gradient react-native-vector-icons @react-native-async-storage/async-storage

# (optional) prettier for nice formatting
npm install -D prettier

# iOS: install pods
cd ios && pod install && cd ..

# Android: rebuild if needed

npx react-native clean
npx @react-native-community/cli init AwsomeProject --version 0.79.2

# run
npx react-native run-android
npx react-native run-ios
```

Notes:
- `react-native-reanimated` requires additional babel/plugin config (see `babel.config.js` below).
- Link native modules if using RN versions that require it (autolinking handles most modern RN versions).

---

## package.json (important deps)

```json
{
  "name": "HabitTrackerApp",
  "version": "0.0.1",
  "private": true,
  "scripts": {
    "android": "react-native run-android",
    "ios": "react-native run-ios",
    "start": "react-native start"
  },
  "dependencies": {
    "@react-navigation/native": "^6.1.6",
    "@react-navigation/native-stack": "^6.9.12",
    "@react-native-async-storage/async-storage": "^1.20.1",
    "react-native-gesture-handler": "^2.9.0",
    "react-native-reanimated": "^3.0.0",
    "react-native-screens": "^3.22.0",
    "react-native-safe-area-context": "^4.5.0",
    "react-native-linear-gradient": "^2.6.2",
    "react-native-vector-icons": "^9.2.0",
    "react": "18.2.0",
    "react-native": "0.72.0"
  }
}
```

---

## babel.config.js

```js
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    'react-native-reanimated/plugin' // keep last
  ]
};
```

---

## index.js

```js
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
```

---

## App.js

```js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { HabitProvider } from './src/context/HabitContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <HabitProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </HabitProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
```

---

## src/navigation/AppNavigator.js

```js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HabitListScreen from '../screens/HabitListScreen';
import HabitDetailScreen from '../screens/HabitDetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="List"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="List" component={HabitListScreen} />
      <Stack.Screen name="Detail" component={HabitDetailScreen} />
    </Stack.Navigator>
  );
}
```

---

## src/context/HabitContext.js

```js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { sampleHabits } from '../utils/sampleData';

export const HabitContext = createContext();

const STORAGE_KEY = 'HABITS_V1';

export function HabitProvider({ children }) {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setHabits(JSON.parse(raw));
        else {
          setHabits(sampleHabits);
        }
      } catch (e) {
        console.warn('Failed to load habits', e);
        setHabits(sampleHabits);
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(habits)).catch(() => {});
  }, [habits]);

  const addHabit = (habit) => {
    setHabits((p) => [{ ...habit, id: Date.now().toString(), history: [] }, ...p]);
  };

  const toggleToday = (habitId) => {
    const today = new Date().toISOString().slice(0, 10);
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const hasToday = h.history.includes(today);
        return {
          ...h,
          history: hasToday ? h.history.filter((d) => d !== today) : [...h.history, today]
        };
      })
    );
  };

  const deleteHabit = (id) => setHabits((p) => p.filter((h) => h.id !== id));

  const editHabit = (id, updates) => setHabits((p) => p.map((h) => (h.id === id ? { ...h, ...updates } : h)));

  return (
    <HabitContext.Provider value={{ habits, addHabit, toggleToday, deleteHabit, editHabit }}>
      {children}
    </HabitContext.Provider>
  );
}
```

---

## src/utils/sampleData.js

```js
export const sampleHabits = [
  { id: 'h1', title: 'Morning Run', note: '20 minutes', color: '#FF7A7A', history: [] },
  { id: 'h2', title: 'Read', note: '30 pages', color: '#7AE7C7', history: [] },
  { id: 'h3', title: 'Meditation', note: '10 minutes', color: '#7AB7FF', history: [] }
];
```

---

## src/components/GradientBackground.js

```js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function GradientBackground({ children }) {
  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#0f172a", "#0b1220", "#081224"]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}
```

---

## src/components/HabitCard.js

```js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function HabitCard({ habit, onPress, onToggle }) {
  const doneCount = habit.history?.length || 0;
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.card, { shadowColor: habit.color }]}>
      <View style={[styles.bar, { backgroundColor: habit.color }]} />
      <View style={styles.content}>
        <Text style={styles.title}>{habit.title}</Text>
        <Text style={styles.note}>{habit.note}</Text>
        <View style={styles.row}>
          <Text style={styles.count}>{doneCount} days</Text>
          <TouchableOpacity onPress={onToggle} style={styles.iconWrap}>
            <Icon name="checkmark-done-circle" size={28} color={doneCount ? habit.color : '#334155'} />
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
    overflow: 'hidden',
    elevation: 6,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
  },
  bar: { width: 8 },
  content: { padding: 16, flex: 1 },
  title: { fontSize: 18, fontWeight: '700', color: '#E6EEF8' },
  note: { marginTop: 6, color: '#9FB4C8' },
  row: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  count: { color: '#9FB4C8' },
  iconWrap: { padding: 6 }
});
```

---

## src/components/FloatingAddButton.js

```js
import React from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function FloatingAddButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8}>
      <Icon name="add" size={28} color="#0b1220" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E6EEF8',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
  },
});
```

---

## src/screens/HabitListScreen.js

```js
import React, { useContext, useState } from 'react';
import { View, Text, SafeAreaView, FlatList, Modal, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { HabitContext } from '../context/HabitContext';
import HabitCard from '../components/HabitCard';
import FloatingAddButton from '../components/FloatingAddButton';
import GradientBackground from '../components/GradientBackground';

export default function HabitListScreen({ navigation }) {
  const { habits, addHabit, toggleToday } = useContext(HabitContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  const submit = () => {
    if (!title.trim()) return;
    addHabit({ title, note, color: '#FFB86B' });
    setTitle('');
    setNote('');
    setModalVisible(false);
  };

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1, padding: 20 }}>
        <Text style={styles.header}>My Habits</Text>
        <FlatList
          data={habits}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingBottom: 140 }}
          renderItem={({ item }) => (
            <HabitCard
              habit={item}
              onPress={() => navigation.navigate('Detail', { id: item.id })}
              onToggle={() => toggleToday(item.id)}
            />
          )}
        />

        <FloatingAddButton onPress={() => setModalVisible(true)} />

        <Modal visible={modalVisible} animationType="slide" transparent>
          <View style={styles.modalWrap}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>New Habit</Text>
              <TextInput placeholder="Title" placeholderTextColor="#9FB4C8" style={styles.input} value={title} onChangeText={setTitle} />
              <TextInput placeholder="Note (optional)" placeholderTextColor="#9FB4C8" style={[styles.input, { height: 80 }]} value={note} onChangeText={setNote} multiline />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
                <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.btnAlt}>
                  <Text style={{ color: '#0b1220' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={submit} style={styles.btnPrimary}>
                  <Text style={{ color: '#0b1220', fontWeight: '700' }}>Add</Text>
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
  header: { fontSize: 34, fontWeight: '800', color: '#E6EEF8', marginBottom: 12 },
  modalWrap: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000055' },
  modalCard: { backgroundColor: '#0b1220', padding: 18, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  modalTitle: { color: '#E6EEF8', fontSize: 18, fontWeight: '700' },
  input: { marginTop: 12, backgroundColor: '#071428', color: '#E6EEF8', padding: 12, borderRadius: 12 },
  btnPrimary: { backgroundColor: '#E6EEF8', padding: 12, borderRadius: 12 },
  btnAlt: { backgroundColor: '#152033', padding: 12, borderRadius: 12 }
});
```

---

## src/screens/HabitDetailScreen.js

```js
import React, { useContext } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { HabitContext } from '../context/HabitContext';
import GradientBackground from '../components/GradientBackground';
import Icon from 'react-native-vector-icons/Ionicons';

export default function HabitDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { habits, toggleToday, deleteHabit } = useContext(HabitContext);
  const habit = habits.find((h) => h.id === id) || {};

  const today = new Date().toISOString().slice(0, 10);
  const doneToday = habit.history?.includes(today);

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 12 }}>
            <Icon name="chevron-back" size={28} color="#E6EEF8" />
          </TouchableOpacity>
          <View style={[styles.card, { borderColor: habit.color || '#FFF' }]}>
            <Text style={styles.title}>{habit.title}</Text>
            <Text style={styles.note}>{habit.note}</Text>
            <View style={{ marginTop: 20 }}>
              <TouchableOpacity onPress={() => toggleToday(habit.id)} style={styles.toggleBtn}>
                <Text style={{ fontWeight: '700' }}>{doneToday ? 'Mark undone' : "Mark done for today"}</Text>
              </TouchableOpacity>
            </View>

            <View style={{ marginTop: 22 }}>
              <Text style={{ color: '#9FB4C8', marginBottom: 8 }}>History</Text>
              {(habit.history || []).length === 0 ? (
                <Text style={{ color: '#9FB4C8' }}>No history yet — start doing it!</Text>
              ) : (
                (habit.history || [])
                  .slice()
                  .reverse()
                  .map((d) => (
                    <View key={d} style={styles.historyRow}>
                      <Text style={{ color: '#E6EEF8' }}>{d}</Text>
                    </View>
                  ))
              )}
            </View>

            <View style={{ marginTop: 28, flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity onPress={() => deleteHabit(habit.id) || navigation.goBack()} style={styles.dangerBtn}>
                <Text style={{ color: '#fff' }}>Delete</Text>
              </TouchableOpacity>
              <View style={{ width: 12 }} />
              <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.goBack()}>
                <Text style={{ color: '#0b1220' }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
    elevation: 6
  },
  title: { fontSize: 26, fontWeight: '800', color: '#E6EEF8' },
  note: { color: '#9FB4C8', marginTop: 8 },
  toggleBtn: { backgroundColor: '#E6EEF8', padding: 12, borderRadius: 12, alignItems: 'center' },
  historyRow: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#0f172a' },
  dangerBtn: { backgroundColor: '#FF6B6B', padding: 12, borderRadius: 12, alignItems: 'center', flex: 1 },
  secondaryBtn: { backgroundColor: '#E6EEF8', padding: 12, borderRadius: 12, alignItems: 'center', flex: 1 }
});
```

---

## src/utils/storage.js

```js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const save = async (key, value) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};
export const load = async (key) => {
  const raw = await AsyncStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
};
```

---

## Styling & design notes

- Colors: dark navy gradient background with light glassy cards. Accent colors for habits come from each habit's `color` property.
- Shadows and rounded corners are used for a modern, soft UI.
- Floating add button uses a bright light surface to create contrast.
- The app is minimalist: list and detail screens, with modal add flow.

---

## Next steps & enhancements

1. Add analytics/tracking: streaks, longest streak, calendar heatmap.  
2. Add reminders (local notifications) using `react-native-push-notification` or `notifee`.  
3. Add editing screen for habit (name, color picker, frequency).  
4. Improve animations via `react-native-reanimated` (animated list, card micro-interactions).  
5. Add syncing with cloud (Firebase or a custom backend).

---

## Troubleshooting

- If vector icons don't show on Android, ensure `react-native-vector-icons` is linked or gradle configuration includes them.
- For reanimated v3, ensure `react-native-reanimated/plugin` is present and add `maven { url 'https://jitpack.io' }` to `android/build.gradle` repositories if needed.

---

If you'd like, I can:
- produce a downloadable zip of the exact file tree,
- convert styles to Tailwind (via `tailwind-rn`),
- add React Native Paper components,
- add a calendar heatmap component for the detail screen.

Tell me which of those you'd like and I'll expand the code accordingly.
