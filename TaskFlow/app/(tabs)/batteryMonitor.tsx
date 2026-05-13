import * as Battery from 'expo-battery';
import { usePowerState } from 'expo-battery';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  const { lowPowerMode, batteryState } = usePowerState();
  const [batteryLevel, setBatteryLevel] = useState<number>(0);

  useEffect(() => {
    Battery.getBatteryLevelAsync().then(setBatteryLevel);

    const subscription = Battery.addBatteryLevelListener(({ batteryLevel: level }) => {
      setBatteryLevel(level);
    });

    return () => subscription.remove();
  }, []);

  function batteryBar(level: number, total = 10): string {
    const clamped = Math.max(0, Math.min(1, level));
    const filled = Math.round(clamped * total);
    return '▰'.repeat(filled) + '▱'.repeat(total - filled) + `${Math.round(clamped * 100)}%`;
  }

  const STATE_LABELS: Record<number, string> = {
    0: 'Inconnu',
    1: 'Sur batterie',
    2: 'En charge ⚡',
    3: 'Pleine 🔋',
  };

  return (
    <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>B3 dev Mobile!</Text>
        </View>
        <View style={styles.section}>
            <Text style={styles.subtitle}>Battery Monitor</Text>

            <Text>{batteryBar(batteryLevel ?? 0)}</Text>
            <Text>Battery State: {STATE_LABELS[batteryState] ?? 'Inconnu'}</Text>
            <Text>Low Power Mode: {lowPowerMode ? 'Enabled' : 'Disabled'}</Text>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  header: {
    marginTop: 60,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  section: {
    gap: 8,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
  },
  body: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
});
