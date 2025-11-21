// StartScreen.js
import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import GradientBackground from '../components/GradientBackground';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  cancelAnimation,
  runOnJS
} from 'react-native-reanimated';

const HIGH_SCORE_KEY = '@high_score_v1';

export default function StartScreen({ navigation }) {
  const [highScore, setHighScore] = useState(0);
  const [lastScore, setLastScore] = useState(null);
  const pulse = useSharedValue(1);
  const showConfetti = useSharedValue(0);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(HIGH_SCORE_KEY);
        if (raw !== null) setHighScore(Number(raw));
      } catch (e) {
        console.warn('load high score failed', e);
      }
    })();
    return () => {
      cancelAnimation(pulse);
    };
  }, []);

  // animated style for trophy (pulses when new high)
  const trophyStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: showConfetti.value ? 1 : 1,
  }));

  // called by GameScreen via callback
  const onGameEnd = useCallback(
    async (score) => {
      setLastScore(score);
      try {
        const prev = await AsyncStorage.getItem(HIGH_SCORE_KEY);
        const prevNum = prev ? Number(prev) : 0;
        if (score > prevNum) {
          // new high score
          await AsyncStorage.setItem(HIGH_SCORE_KEY, String(score));
          setHighScore(score);

          // animate pulse + confetti briefly
          showConfetti.value = 1;
          pulse.value = withRepeat(withTiming(1.12, { duration: 260 }), 4, true);
          // stop confetti after 1400ms
          setTimeout(() => { 
            runOnJS(() => {
              showConfetti.value = 0;
            })();
            cancelAnimation(pulse);
            pulse.value = withTiming(1, { duration: 120 });
          }, 1400);
        }
      } catch (e) {
        console.warn('save high score failed', e);
      }
    },
    [pulse, showConfetti]
  );

  // start / restart game
  const startGame = () => {
    navigation.navigate('Game', { onGameEnd, highScore: highScore });
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity 
    onPress={() => navigation.openDrawer()}>
          <Ionicons name="reorder-two-outline" size={28} color="#FF7A7A" />
            </TouchableOpacity>
          <Text style={styles.title}>Catch the Balls</Text>
        </View>

        <View style={styles.center}>
          <Animated.View style={[styles.trophyWrap, trophyStyle]}>
            <Ionicons name="trophy" size={64} color="#ffd166" />
          </Animated.View>

          <Text style={styles.highLabel}>High Score</Text>
          <Text style={styles.highScore}>{highScore}</Text>

          {lastScore !== null && (
            <View style={styles.lastRow}>
              <Text style={styles.lastLabel}>Last Score</Text>
              <Text style={styles.lastScore}>{lastScore}</Text>
            </View>
          )}

          <TouchableOpacity activeOpacity={0.85} style={styles.startBtn} onPress={startGame}>
            <Text style={styles.startBtnText}>Play</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.secondaryBtn}
            onPress={() => {
              Alert.alert('How to play', 'Move the basket and catch balls. Miss one and it’s game over!');
            }}
          >
            <Text style={styles.secondaryBtnText}>How to Play</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.small}>Tip: swipe the basket to move</Text>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'space-between' },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { color: '#fff', fontSize: 22, fontWeight: '700' },
  center: { alignItems: 'center', marginTop: 12 },
  trophyWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,209,102,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  highLabel: { color: '#9ca3af', marginTop: 8, fontSize: 14 },
  highScore: { color: '#fff', fontSize: 48, fontWeight: '800' },
  lastRow: { marginTop: 12, alignItems: 'center' },
  lastLabel: { color: '#9ca3af', fontSize: 12 },
  lastScore: { color: '#fff', fontSize: 22, fontWeight: '700' },
  startBtn: {
    marginTop: 22,
    backgroundColor: '#06b6d4',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 14,
    shadowColor: '#06b6d4',
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  startBtnText: { color: '#04111d', fontWeight: '800', fontSize: 18 },
  secondaryBtn: {
    marginTop: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  secondaryBtnText: { color: '#cbd5e1' },
  footer: { alignItems: 'center', paddingBottom: 12 },
  small: { color: '#94a3b8' },
});
