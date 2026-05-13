# TaskFlow — Guide React Native + Expo

## Ce qui a été fait

- Projet initialisé avec **Expo Router** (navigation par fichiers, comme Next.js)
- Structure de base : onglets `(tabs)/index.tsx` et `(tabs)/explore.tsx`
- Configuration TypeScript avec `tsconfig.json` + `expo/tsconfig.base`
- Fix VS Code : version Node (nvm v24) + flag `jsx: react-native` dans tsconfig
- HomeScreen nettoyé avec styles explicites pour éviter le fond noir

---

## Stack technique

| Outil | Rôle |
|---|---|
| Expo SDK 54 | Framework mobile multiplateforme |
| Expo Router 6 | Navigation basée sur les fichiers |
| React Native 0.81 | Rendu natif iOS/Android |
| TypeScript 5.9 | Typage statique |
| React 19 | UI déclarative |

---

## Niveau 1 — Modifier le HomeScreen (bases)

### Objectif : afficher du texte, des couleurs, une structure simple

```tsx
// app/(tabs)/index.tsx
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Bonjour 👋</Text>
      <Text style={styles.body}>Bienvenue sur TaskFlow</Text>
    </ScrollView>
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
    marginTop: 60,
  },
  body: {
    fontSize: 16,
    color: '#555',
    marginTop: 12,
  },
});
```

### Concepts clés niveau 1

- **`View`** = `<div>` en React Native, conteneur de base
- **`Text`** = seul composant pour afficher du texte (pas de `<p>`, `<h1>`, etc.)
- **`ScrollView`** = zone scrollable verticalement
- **`StyleSheet.create`** = CSS-in-JS, toutes les valeurs sont des nombres (pas de `px`)
- **`flex: 1`** = prend tout l'espace disponible (comme `flex: 1` en CSS)
- Pas de `rem`, `em`, `%` en React Native : uniquement des **dp (density-independent pixels)**

---

## Niveau 2 — État local et interaction

### Objectif : bouton, compteur, état avec `useState`

```tsx
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Compteur : {count}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
        <Text style={styles.buttonText}>Incrémenter</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonReset} onPress={() => setCount(0)}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 32 },
  button: { backgroundColor: '#6C63FF', paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12, marginBottom: 12 },
  buttonReset: { backgroundColor: '#ccc', paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
```

### Concepts clés niveau 2

- **`useState`** = état local du composant, déclenche un re-render à chaque changement
- **`TouchableOpacity`** = bouton avec effet de transparence au tap
- **`justifyContent` / `alignItems`** = Flexbox (axe principal / axe secondaire)
- En React Native, **tout est Flexbox** par défaut (colonne)

---

## Niveau 3 — Liste de données avec FlatList

### Objectif : afficher une liste de tâches dynamique

```tsx
import { FlatList, StyleSheet, Text, View } from 'react-native';

type Task = { id: string; title: string; done: boolean };

const TASKS: Task[] = [
  { id: '1', title: 'Apprendre React Native', done: true },
  { id: '2', title: 'Créer une app Expo', done: true },
  { id: '3', title: 'Maîtriser FlatList', done: false },
  { id: '4', title: 'Déployer sur le store', done: false },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes tâches</Text>
      <FlatList
        data={TASKS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskRow}>
            <Text style={styles.checkbox}>{item.done ? '✅' : '⬜'}</Text>
            <Text style={[styles.taskText, item.done && styles.done]}>
              {item.title}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  taskRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  checkbox: { fontSize: 20, marginRight: 12 },
  taskText: { fontSize: 16, color: '#333' },
  done: { textDecorationLine: 'line-through', color: '#aaa' },
});
```

### Concepts clés niveau 3

- **`FlatList`** = liste virtualisée performante (ne rend que les éléments visibles)
- **`keyExtractor`** = identifiant unique par item (comme `key` en React)
- **`renderItem`** = fonction de rendu pour chaque élément
- **`[styles.a, condition && styles.b]`** = styles conditionnels (tableau de styles)
- Préférer `FlatList` à `ScrollView + map` pour les longues listes

---

## Niveau 4 — Formulaire et saisie utilisateur

### Objectif : ajouter des tâches avec un champ texte

```tsx
import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Task = { id: string; title: string };

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), title: input.trim() }]);
    setInput('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.title}>TaskFlow</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.task}>• {item.title}</Text>
        )}
        style={styles.list}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Nouvelle tâche..."
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  list: { flex: 1 },
  task: { fontSize: 16, paddingVertical: 8, color: '#333', borderBottomWidth: 1, borderBottomColor: '#eee' },
  inputRow: { flexDirection: 'row', gap: 8, paddingBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16 },
  addBtn: { backgroundColor: '#6C63FF', width: 48, height: 48, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 28, lineHeight: 32 },
});
```

### Concepts clés niveau 4

- **`TextInput`** = champ de saisie natif, contrôlé avec `value` + `onChangeText`
- **`KeyboardAvoidingView`** = évite que le clavier cache le formulaire
- **`Platform.OS`** = `'ios'` ou `'android'`, permet d'adapter le comportement
- **`returnKeyType`** = personnalise le bouton "Entrée" du clavier

---

## Niveau 5 — Navigation avec Expo Router

### Objectif : naviguer entre écrans, passer des paramètres

Expo Router fonctionne comme Next.js : **chaque fichier = une route**.

```
app/
  (tabs)/
    index.tsx       → onglet Home  ("/")
    explore.tsx     → onglet Explore ("/explore")
  task/
    [id].tsx        → route dynamique ("/task/42")
  _layout.tsx       → layout racine
```

**Naviguer vers un écran :**
```tsx
import { router } from 'expo-router';

// Navigation programmatique
router.push('/task/42');
router.replace('/'); // remplace sans historique
router.back();       // retour

// Composant Link (comme <a href>)
import { Link } from 'expo-router';
<Link href="/task/42">Voir la tâche</Link>
```

**Créer une route dynamique `app/task/[id].tsx` :**
```tsx
import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function TaskDetail() {
  const { id } = useLocalSearchParams();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Tâche #{id}</Text>
    </View>
  );
}
```

### Concepts clés niveau 5

- **`app/_layout.tsx`** = layout partagé (headers, tabs, drawer)
- **`useLocalSearchParams`** = récupère les paramètres de l'URL
- **`(tabs)/`** = groupe de routes (les parenthèses n'apparaissent pas dans l'URL)
- **`router.push` vs `router.replace`** = avec ou sans retour arrière possible

---

## Niveau 6 — Persistance des données avec AsyncStorage

### Objectif : sauvegarder les tâches entre les sessions

```bash
npx expo install @react-native-async-storage/async-storage
```

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

type Task = { id: string; title: string };

const STORAGE_KEY = 'tasks';

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Charger au démarrage
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((json) => {
      if (json) setTasks(JSON.parse(json));
    });
  }, []);

  // Sauvegarder à chaque modification
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // ... reste du composant
}
```

### Concepts clés niveau 6

- **`AsyncStorage`** = stockage clé/valeur persistant (comme `localStorage` sur le web)
- **`useEffect(() => {}, [])`** = s'exécute une seule fois au montage
- **`useEffect(() => {}, [tasks])`** = s'exécute à chaque changement de `tasks`
- Toujours stocker en JSON (`JSON.stringify` / `JSON.parse`)

---

## Niveau 7 — Thème sombre / clair et design system

### Objectif : supporter le dark mode, créer des composants réutilisables

```tsx
import { useColorScheme } from 'react-native';

export default function HomeScreen() {
  const scheme = useColorScheme(); // 'light' | 'dark'
  const isDark = scheme === 'dark';

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#000' : '#fff' }}>
      <Text style={{ color: isDark ? '#fff' : '#000' }}>
        Thème : {scheme}
      </Text>
    </View>
  );
}
```

**Créer un hook personnalisé `hooks/use-colors.ts` :**
```ts
import { useColorScheme } from 'react-native';

export function useColors() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  return {
    background: isDark ? '#0a0a0a' : '#ffffff',
    text: isDark ? '#f0f0f0' : '#1a1a1a',
    card: isDark ? '#1c1c1e' : '#f2f2f7',
    primary: '#6C63FF',
  };
}
```

### Concepts clés niveau 7

- **`useColorScheme`** = hook natif pour détecter le thème système
- **Hooks personnalisés** = fonctions préfixées `use`, réutilisables dans tous les composants
- Centraliser les couleurs évite la duplication et facilite le changement de thème

---

## Niveau 8 — Animations avec Reanimated

### Objectif : animer l'apparition d'éléments

```tsx
import { useEffect } from 'react';
import { Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';

function AnimatedCard({ title }: { title: string }) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
    translateY.value = withSpring(0);
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ padding: 16, backgroundColor: '#f0f0f0', borderRadius: 12, margin: 8 }, style]}>
      <Text>{title}</Text>
    </Animated.View>
  );
}
```

### Concepts clés niveau 8

- **`useSharedValue`** = valeur partagée entre JS et le thread UI natif
- **`useAnimatedStyle`** = style calculé sur le thread UI (performances maximales)
- **`withTiming`** = animation linéaire vers une valeur
- **`withSpring`** = animation physique avec rebond
- **`Animated.View`** = wrapper qui accepte les styles animés

---

## Niveau 9 — Architecture : Context API et gestion d'état global

### Objectif : partager l'état des tâches entre plusieurs écrans

**`context/tasks-context.tsx` :**
```tsx
import { createContext, useContext, useState } from 'react';

type Task = { id: string; title: string; done: boolean };
type TasksContextType = {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
};

const TasksContext = createContext<TasksContextType | null>(null);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (title: string) => {
    setTasks((prev) => [...prev, { id: Date.now().toString(), title, done: false }]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, toggleTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used inside TasksProvider');
  return ctx;
}
```

**Envelopper l'app dans `app/_layout.tsx` :**
```tsx
import { TasksProvider } from '@/context/tasks-context';

export default function RootLayout() {
  return (
    <TasksProvider>
      <Stack />
    </TasksProvider>
  );
}
```

**Utiliser dans n'importe quel composant :**
```tsx
const { tasks, addTask, toggleTask } = useTasks();
```

### Concepts clés niveau 9

- **Context API** = état global léger sans bibliothèque externe
- **Provider pattern** = enveloppe l'arbre de composants pour partager l'état
- **Hook personnalisé** (`useTasks`) = encapsule l'accès au context + validation
- Pour des apps plus complexes, considérer **Zustand** (plus simple) ou **Redux Toolkit**

---

## Niveau 10 — Déploiement avec EAS Build

### Objectif : créer un build pour le store

```bash
# Installer EAS CLI
npm install -g eas-cli

# Se connecter à son compte Expo
eas login

# Configurer le projet
eas build:configure

# Build de développement (pour tester sur device)
eas build --profile development --platform android

# Build de production
eas build --profile production --platform android
eas build --profile production --platform ios

# Soumettre sur les stores
eas submit --platform android
eas submit --platform ios
```

**`eas.json` généré :**
```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  }
}
```

### Concepts clés niveau 10

- **EAS Build** = service cloud Expo pour compiler iOS/Android sans Mac/Xcode local
- **Development build** = APK/IPA avec le client Expo intégré pour le dev
- **Production build** = build signé prêt pour le store
- **`app.json`** = configuration de l'app (nom, icône, splash screen, permissions)

---

## Récapitulatif des composants React Native essentiels

| Composant | Usage |
|---|---|
| `View` | Conteneur (div) |
| `Text` | Texte (obligatoire, pas de texte nu) |
| `ScrollView` | Zone scrollable (petites listes) |
| `FlatList` | Liste virtualisée (grandes listes) |
| `TextInput` | Champ de saisie |
| `TouchableOpacity` | Bouton avec effet visuel |
| `Pressable` | Bouton plus configurable |
| `Image` | Image locale ou distante |
| `Modal` | Fenêtre modale |
| `ActivityIndicator` | Spinner de chargement |
| `KeyboardAvoidingView` | Gestion du clavier |
| `SafeAreaView` | Respect des encoches/notchs |

## Ressources

- [Documentation Expo](https://docs.expo.dev)
- [Documentation React Native](https://reactnative.dev/docs)
- [Expo Router](https://expo.github.io/router)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
