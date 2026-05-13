import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>B3 dev Mobile!</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.subtitle}>TaskFlow</Text>
        <Text style={styles.body}>
          This is a starter app for: Expo + React Native project.
        </Text>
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
