import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Vibration, 
  SafeAreaView, 
  Alert 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const WORK_TIME = 25 * 60; // 25 минут в секундах
const BREAK_TIME = 5 * 60;  // 5 минут в секундах

export default function App() {
  const [secondsLeft, setSecondsLeft] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isWorking, setIsWorking] = useState(true);
  
  // Используем useRef для хранения интервала, чтобы очищать его
  const timerRef = useRef(null);

  useEffect(() => {
    if (isActive && secondsLeft > 0) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      handleTimerEnd();
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, secondsLeft]);

  const handleTimerEnd = () => {
    Vibration.vibrate([500, 500, 500]); // Вибросигнал об окончании
    const nextMode = !isWorking;
    const nextTime = nextMode ? WORK_TIME : BREAK_TIME;
    
    setIsWorking(nextMode);
    setSecondsLeft(nextTime);
    setIsActive(false);

    Alert.alert(
      nextMode ? "Пора за работу!" : "Время отдохнуть!",
      nextMode ? "Перерыв окончен." : "Вы отлично потрудились."
    );
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsWorking(true);
    setSecondsLeft(WORK_TIME);
    clearInterval(timerRef.current);
  };

  // Форматирование времени в вид ММ:СС
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <SafeAreaView style={[styles.container, isWorking ? styles.workBg : styles.breakBg]}>
      <StatusBar style="light" />
      
      <View style={styles.header}>
        <Text style={styles.statusText}>
          {isWorking ? 'ФОКУС' : 'ОТДЫХ'}
        </Text>
      </View>

      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.button} onPress={toggleTimer}>
          <Text style={styles.buttonText}>
            {isActive ? 'ПАУЗА' : 'СТАРТ'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={resetTimer}>
          <Text style={styles.buttonText}>СБРОС</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  workBg: {
    backgroundColor: '#E74C3C', // Красный для работы
  },
  breakBg: {
    backgroundColor: '#2ECC71', // Зеленый для отдыха
  },
  header: {
    marginBottom: 20,
  },
  statusText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    letterSpacing: 2,
  },
  timerContainer: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 8,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  timerText: {
    fontSize: 64,
    fontWeight: '200',
    color: '#FFF',
  },
  controls: {
    flexDirection: 'row',
    marginTop: 50,
  },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginHorizontal: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFF',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
});