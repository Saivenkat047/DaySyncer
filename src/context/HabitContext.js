// src/context/HabitContext.js
import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSampleHabit } from '../utils/createSampleHabit';

export const HabitContext = createContext();

const CURRENT_USER_KEY = '@currentUser';
const USERS_LIST_KEY = '@users_list';

export function HabitProvider({ children }) {
  const [userName, setUserName] = useState(null); // current active user
  const [users, setUsers] = useState([]); // list of all usernames
  const [habits, setHabits] = useState([]);
  const [isReady, setIsReady] = useState(false); // app finished initial load

  // ----------- LOAD USERS LIST & CURRENT USER (first launch) -----------
  useEffect(() => {
    const loadInitial = async () => {
      try {
        const rawUsers = await AsyncStorage.getItem(USERS_LIST_KEY);
        const savedUsers = rawUsers ? JSON.parse(rawUsers) : [];
        setUsers(savedUsers);

        const savedUser = await AsyncStorage.getItem(CURRENT_USER_KEY);
        if (savedUser) {
          setUserName(savedUser);
        } else {
          setUserName(null); // triggers NameScreen for first launch or when logged out
        }
      } catch (e) {
        console.warn('Failed to load users/currentUser', e);
        setUsers([]);
        setUserName(null);
      } finally {
        setIsReady(true);
      }
    };

    loadInitial();
  }, []);

  // ----------- LOAD HABITS WHEN USER CHANGES -----------
  useEffect(() => {
    if (!userName) {
      setHabits([]); // no user selected -> no habits to show
      return;
    }

    const loadHabits = async () => {
      try {
        const key = `@habits_${userName}`;
        const raw = await AsyncStorage.getItem(key);
        if (raw) setHabits(JSON.parse(raw));
        else setHabits([]); // NEW user -> start with empty habits
      } catch (e) {
        console.warn('Failed to load habits for user', userName, e);
        setHabits([]);
      }
    };

    loadHabits();
  }, [userName]);

  // ----------- SAVE HABITS WHEN THEY CHANGE -----------
  useEffect(() => {
    if (!userName) return;
    const key = `@habits_${userName}`;
    AsyncStorage.setItem(key, JSON.stringify(habits)).catch((e) =>
      console.warn('Failed to save habits', e)
    );
  }, [habits, userName]);

  // ----------- SAVE USERS LIST WHEN CHANGES -----------
  useEffect(() => {
    AsyncStorage.setItem(USERS_LIST_KEY, JSON.stringify(users)).catch((e) =>
      console.warn('Failed to save users list', e)
    );
  }, [users]);

  // ----------- SET / SWITCH ACTIVE USER -----------
  const setActiveUser = async (name) => {
    try {
      // set active user in memory
      setUserName(name);
      // persist last active user
      await AsyncStorage.setItem(CURRENT_USER_KEY, name);
      // Ensure the user exists in users list
      setUsers((prev) => (prev.includes(name) ? prev : [name, ...prev]));
    } catch (e) {
      console.warn('Failed to set active user', e);
    }
  };

  // ----------- ADD NEW USER (and make active) -----------
const addUser = async (name) => {
  if (!name || !name.trim()) return;
  const trimmed = name.trim();

  // if already exists just set active
  if (users.includes(trimmed)) {
    await setActiveUser(trimmed);
    return;
  }

  // decide initial habits: only add sample if this is the very first user
  const initialHabits = users.length < 1 ? [createSampleHabit()] : [];

  // prepare new users list
  const newUsers = [trimmed, ...users];

  // persist users list first
  try {
    await AsyncStorage.setItem(USERS_LIST_KEY, JSON.stringify(newUsers));
    // persist initial habits for the new user BEFORE activating them
    await AsyncStorage.setItem(`@habits_${trimmed}`, JSON.stringify(initialHabits));
  } catch (e) {
    console.warn('Failed to persist user data', e);
    // still attempt to continue: fallthrough
  }

  // update in-memory users and activate user (which will load the saved habits)
  setUsers(newUsers);
  await setActiveUser(trimmed);
};

  // ----------- REMOVE USER -----------
  const removeUser = async (name) => {
    if (!name) return;
    try {
      const newList = users.filter((u) => u !== name);
      setUsers(newList);
      await AsyncStorage.setItem(USERS_LIST_KEY, JSON.stringify(newList));

      // remove that user's habits from storage
      await AsyncStorage.removeItem(`@habits_${name}`);

      // if removed user was active, switch to first user in list or null
      if (userName === name) {
        if (newList.length > 0) {
          await setActiveUser(newList[0]);
        } else {
          setUserName(null);
          await AsyncStorage.removeItem(CURRENT_USER_KEY);
          setHabits([]);
        }
      }
    } catch (e) {
      console.warn('Failed to remove user', e);
    }
  };

  // ----------- HABIT ACTIONS -----------
  const addHabit = (habit) => {
    setHabits((p) => [
      { ...habit, id: Date.now().toString(), history: [] },
      ...p,
    ]);
  };

  const toggleToday = (habitId) => {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const yesterday = new Date();
    yesterday.setDate(new Date().getDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);
  
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
  
        const hasToday = h.history.includes(today);
        let history = [...h.history];
        let streak = h.streak || 0;
  
        if (hasToday) {
          // Remove today — revert streak to what it was before today
          history = history.filter((d) => d !== today);
  
          // Recalculate streak from remaining history
          const sorted = [...history].sort();
          let newStreak = 0;
          let lastDate = null;
  
          for (const date of sorted) {
            if (!lastDate) {
              newStreak = 1;
            } else {
              const prevDay = new Date(lastDate);
              prevDay.setDate(prevDay.getDate() + 1);
              const nextDayStr = prevDay.toISOString().slice(0, 10);
              if (date === nextDayStr) newStreak++;
              else newStreak = 1; // break in streak
            }
            lastDate = date;
          }
  
          return { ...h, history, streak: newStreak };
        } else {
          // Add today
          history.push(today);
          const lastCompletedDate = history[history.length - 2]; // before adding today
          const isConsecutive = lastCompletedDate === yesterdayStr;
          streak = isConsecutive ? (h.streak || 0) + 1 : 1;
  
          return { ...h, history, streak };
        }
      })
    );
  };  

  const deleteHabit = (id) => setHabits((p) => p.filter((h) => h.id !== id));

  const resetHabit = (id) => {
    const today = new Date().toISOString().slice(0, 10);
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        return {
          ...h,
          history: [],
          startDate: today,
          streak: 0,
          // Optionally reset longestStreak:
          // longestStreak: 0,
        };
      })
    );
  };

  const editHabit = (id, updates) => setHabits((p) => p.map((h) => (h.id === id ? { ...h, ...updates } : h)));

  return (
    <HabitContext.Provider
      value={{
        // app/user state
        isReady, // use in UI to show a splash loader if desired
        users,
        userName,
        setActiveUser,
        addUser,
        removeUser,
        // habits API
        habits,
        addHabit,
        toggleToday,
        deleteHabit,
        resetHabit,
        editHabit,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}
