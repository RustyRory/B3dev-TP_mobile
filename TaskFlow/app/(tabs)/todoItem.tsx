import TodoItem from '@/components/todo-item';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Something", completed: false },
    { id: 2, title: "Something else", completed: false },
    { id: 3, title: "Soulever mathis", completed: false },
  ]);

  const toggleTodo = (id: number) => {
    setTodos(prev =>
      prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow</Text>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          title={todo.title}
          completed={todo.completed}
          onToggle={() => toggleTodo(todo.id)}
        />
      ))}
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
