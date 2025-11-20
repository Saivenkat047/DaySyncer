// GameScreen.js
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import GradientBackground from '../components/GradientBackground';
import Basket from './Basket'; // your fixed basket
import Ball from './Ball'; // ball from previous implementation
import { useSharedValue } from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function GameScreen({ navigation, route }) {
  const [balls, setBalls] = useState([]);
  const [score, setScore] = useState(0);
  const [spawnIntervalMs, setSpawnIntervalMs] = useState(1100);
  const spawnTimerRef = useRef(null);
  const nextBallId = useRef(1);

  // basket shared values
  const basketX = useSharedValue(SCREEN_WIDTH / 2);
  const basketWidth = useSharedValue(120);
  const basketY = useSharedValue(SCREEN_HEIGHT - 140);

  const onGameEndCallback = route.params?.onGameEnd;

  // spawn logic (random size/speed)
  const spawnBall = () => {
    const id = nextBallId.current++;
    const size = Math.floor(Math.random() * 32) + 28;
    const x = Math.floor(Math.random() * (SCREEN_WIDTH - size)) + size / 2;
    const baseDuration = Math.floor(Math.random() * 1700) + 2600; // ms
    const difficultyFactor = Math.max(0.6, 1 - score * 0.02);
    const duration = Math.max(700, Math.floor(baseDuration * difficultyFactor));
    setBalls((b) => [...b, { id, x, size, duration }]);
  };

  // start spawn loop
  useEffect(() => {
    spawnTimerRef.current = setInterval(() => {
      spawnBall();
      setSpawnIntervalMs((prev) => Math.max(380, prev - 6));
    }, spawnIntervalMs);

    return () => {
      if (spawnTimerRef.current) {
        clearInterval(spawnTimerRef.current);
        spawnTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
    spawnTimerRef.current = setInterval(spawnBall, spawnIntervalMs);
    return () => clearInterval(spawnTimerRef.current);
  }, [spawnIntervalMs]);

  const handleCatch = (id) => {
    setScore((s) => s + 1);
    setBalls((arr) => arr.filter((b) => b.id !== id));
    setSpawnIntervalMs((prev) => Math.max(350, prev - 6));
  };

  const endGame = (forced = false) => {
    // stop spawn
    if (spawnTimerRef.current) {
      clearInterval(spawnTimerRef.current);
      spawnTimerRef.current = null;
    }
    setBalls([]);
    // send final score to StartScreen
    if (typeof onGameEndCallback === 'function') {
      try {
        onGameEndCallback(score);
      } catch (e) {
        console.warn('onGameEnd error', e);
      }
    }
    // stylish transition back
    navigation.goBack();
  };

  const handleMiss = (id) => {
    // Miss -> end game
    endGame();
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        {/* Top HUD */}
        <View style={styles.hud}>
          <View style={styles.hudLeft}>
            <Text style={styles.hudLabel}>High</Text>
            <Text style={styles.hudValue}>
              {/* optionally read highscore if passed via params or AsyncStorage */}
              {route.params?.highScore ?? '—'}
            </Text>
          </View>

          <View style={styles.hudCenter}>
            <Text style={styles.title}>Catch the Balls</Text>
          </View>

          <View style={styles.hudRight}>
            <Text style={styles.hudLabel}>Score</Text>
            <Text style={styles.hudValue}>{score}</Text>
          </View>
        </View>

        {/* Game area */}
        <View style={styles.playArea}>
          {balls.map((b) => (
            <Ball
              key={b.id}
              id={b.id}
              startX={b.x}
              size={b.size}
              duration={b.duration}
              screenHeight={SCREEN_HEIGHT}
              basketX={basketX}
              basketWidth={basketWidth}
              basketY={basketY}
              onCatch={handleCatch}
              onMiss={handleMiss}
            />
          ))}
        </View>

        {/* Basket */}
        <Basket basketX={basketX} basketWidth={basketWidth} basketY={basketY} screenWidth={SCREEN_WIDTH} />

        {/* Exit (cross) */}
        <TouchableOpacity style={styles.crossBtn} activeOpacity={0.8} onPress={() => endGame(true)}>
          <Ionicons name="close-circle" size={44} color="rgba(255,255,255,0.9)" />
        </TouchableOpacity>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hud: {
    height: 88,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hudLeft: { alignItems: 'flex-start' },
  hudRight: { alignItems: 'flex-end' },
  hudCenter: { position: 'absolute', left: 0, right: 0, alignItems: 'center', top: 12 },
  hudLabel: { color: '#94a3b8', fontSize: 12 },
  hudValue: { color: '#fff', fontSize: 20, fontWeight: '700' },
  title: { color: '#fff', fontSize: 16, fontWeight: '800' },
  playArea: { flex: 1 },
  crossBtn: { position: 'absolute', top: 36, right: 12, zIndex: 20 },
});
