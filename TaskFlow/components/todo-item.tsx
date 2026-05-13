import { Pressable, View, Text } from "react-native";
import { StyleSheet } from 'react-native';

interface TodoItemProps {
    title: string;
    completed: boolean;
    onToggle: () => void;
}

export default function TodoItem({ title, completed, onToggle }: TodoItemProps) {

    return (
        <View style={styles.container}>
            <Pressable onPress={onToggle} style={styles.button}>
                <Text style={[styles.title, completed && styles.completed]}>{completed ? "✓" : "○"} {title}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#a2ff9f',
    borderRadius: 5,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#538851',
  },
});
