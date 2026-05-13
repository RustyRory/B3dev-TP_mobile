# Workflow — Création d'une page React Native avec Expo Router

### 1. Installation du projet Expo

```bash
npx create-expo-app@latest TaskFlow
cd TaskFlow
npx expo start
```

- Framework : **Expo SDK 54** avec **Expo Router 6** (navigation par fichiers)
- Langage : **TypeScript 5.9**
- Structure de base générée : `app/(tabs)/index.tsx`, `app/_layout.tsx`, `app/(tabs)/_layout.tsx`
- Fix VS Code : version Node via nvm v24, flag `jsx: react-native` dans `tsconfig.json`

---

### 2. BatteryMonitor — `app/(tabs)/batteryMonitor.tsx`

**Ce qui a été fait :**
- Installation de `expo-battery` (`npx expo install expo-battery`)
- Affichage du niveau de batterie sous forme de barre de progression textuelle (`▰▱`)
- Lecture de l'état de charge (sur batterie / en charge / pleine) via `usePowerState()`
- Abonnement temps réel aux changements via `Battery.addBatteryLevelListener`
- Nettoyage de l'abonnement au démontage du composant (`subscription.remove()`)

**Concepts clés illustrés :**
- `useEffect` avec cleanup
- Hook natif `usePowerState`
- `Record<number, string>` pour mapper des états numériques en libellés

---

### 3. TodoItem — `components/todo-item.tsx` + `app/(tabs)/todoItem.tsx`

**Ce qui a été fait :**
- Création d'un composant réutilisable `TodoItem` avec props typées (`title`, `completed`, `onToggle`)
- Affichage conditionnel : `✓` si complété, `○` sinon
- Style barré (`textDecorationLine: 'line-through'`) quand la tâche est faite
- Bouton via `Pressable` avec `onPress`

**Concepts clés illustrés :**
- Interface TypeScript pour les props (`interface TodoItemProps`)
- Styles conditionnels : `[styles.title, completed && styles.completed]`
- Composant contrôlé : l'état est géré par le parent

---

---

## Workflow — Créer une page "Carte de profil utilisateur"

### Objectif

Créer un écran `app/(tabs)/profileCard.tsx` affichant une carte avec :
- Un conteneur fond gris clair, coins arrondis
- Un avatar rond centré en haut
- Le nom de l'utilisateur centré
- Une rangée de 3 statistiques ("42 posts", "1k2 followers", "380 following")
- Un bouton "Suivre" centré en bas

---

### Étape 1 — Créer le fichier de la page

Créer le fichier `app/(tabs)/profileCard.tsx`. Avec Expo Router, **le nom du fichier = la route**. Ce fichier sera automatiquement accessible via l'onglet ou l'URL `/profileCard`.

---

### Étape 2 — Poser la structure JSX

La hiérarchie de composants à construire :

```
<View>                        ← fond plein, centrage global (flex)
  <View style="card">         ← la carte : fond gris, coins arrondis, padding
    <Image />                 ← avatar rond (borderRadius = moitié de la taille)
    <Text />                  ← nom de l'utilisateur
    <View style="statsRow">   ← ligne horizontale (flexDirection: 'row')
      <View style="stat" />   ← "42 posts"
      <View style="stat" />   ← "1k2 followers"
      <View style="stat" />   ← "380 following"
    </View>
    <TouchableOpacity />      ← bouton "Suivre"
  </View>
</View>
```

**Composants React Native utilisés :**
- `View` — tous les conteneurs
- `Text` — tous les textes (nom, chiffres, labels, bouton)
- `Image` — l'avatar (source locale ou URL)
- `TouchableOpacity` — le bouton avec effet au tap
- `StyleSheet` — les styles

---

### Étape 3 — Styler le conteneur principal

Le `<View>` racine doit :
- Prendre tout l'écran : `flex: 1`
- Centrer la carte horizontalement et verticalement : `justifyContent: 'center'`, `alignItems: 'center'`
- Avoir un fond neutre (blanc ou gris très clair)

```ts
screen: {
  flex: 1,
  backgroundColor: '#f5f5f5',
  justifyContent: 'center',
  alignItems: 'center',
}
```

---

### Étape 4 — Styler la carte

Le `<View style={styles.card}>` est le bloc central. Il doit :
- Avoir un fond gris clair : `backgroundColor: '#E8E8E8'`
- Des coins arrondis : `borderRadius: 20`
- Du padding intérieur pour aérer : `padding: 24`
- Aligner ses enfants en colonne centrée : `alignItems: 'center'`
- Avoir une largeur fixe ou relative : `width: 300` (ou `'80%'`)
- Optionnel : une ombre portée pour le relief (`elevation` sur Android, `shadowColor` sur iOS)

```ts
card: {
  backgroundColor: '#E8E8E8',
  borderRadius: 20,
  padding: 24,
  alignItems: 'center',
  width: 300,
  elevation: 4,          // Android
  shadowColor: '#000',   // iOS
  shadowOpacity: 0.1,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
}
```

---

### Étape 5 — L'avatar rond

`<Image>` avec une taille fixe (ex: 90×90) et un `borderRadius` égal à **la moitié** de la taille pour obtenir un cercle parfait.

```ts
avatar: {
  width: 90,
  height: 90,
  borderRadius: 45,      // = width / 2
  marginBottom: 16,
}
```

La source de l'image peut être :
- Une URL distante : `source={{ uri: 'https://...' }}`
- Une image locale : `source={require('../../assets/avatar.png')}`

---

### Étape 6 — Le nom de l'utilisateur

Un simple `<Text>` centré sous l'avatar. Pas besoin de conteneur supplémentaire, la carte est déjà en `alignItems: 'center'`.

```ts
name: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#1a1a1a',
  marginBottom: 20,
}
```

---

### Étape 7 — La rangée de statistiques

Un `<View>` en `flexDirection: 'row'` contenant 3 blocs identiques. Pour les espacer **également**, utiliser `justifyContent: 'space-around'` (espace autour de chaque bloc) ou `space-between` (espace entre les blocs).

Chaque statistique est un `<View>` avec :
- Un `<Text>` pour le chiffre (gros, gras)
- Un `<Text>` pour le label (petit, gris)
- `alignItems: 'center'` pour centrer le texte dans le bloc

```ts
statsRow: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: '100%',
  marginBottom: 24,
}

statBlock: {
  alignItems: 'center',
}

statNumber: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#1a1a1a',
}

statLabel: {
  fontSize: 12,
  color: '#888',
  marginTop: 2,
}
```

---

### Étape 8 — Le bouton "Suivre"

Un `<TouchableOpacity>` avec un `<Text>` à l'intérieur. Centré automatiquement car la carte est en `alignItems: 'center'`.

```ts
button: {
  backgroundColor: '#6C63FF',
  paddingHorizontal: 40,
  paddingVertical: 12,
  borderRadius: 24,        // très arrondi = style "pill"
}

buttonText: {
  color: '#fff',
  fontWeight: '600',
  fontSize: 16,
}
```

---

### Étape 9 — Enregistrer l'onglet dans la navigation

Dans `app/(tabs)/_layout.tsx`, ajouter une entrée `<Tabs.Screen>` pour le nouvel écran :

```tsx
<Tabs.Screen
  name="profileCard"
  options={{
    title: 'Profil',
    tabBarIcon: ({ color }) => <TabBarIcon name="person" color={color} />,
  }}
/>
```

---

### Étape 10 — Tester

```bash
npx expo start
```

Ouvrir sur le device/simulateur et naviguer vers l'onglet "Profil". Vérifier :
- [ ] La carte est centrée sur l'écran
- [ ] L'avatar est bien rond
- [ ] Les 3 stats sont alignées horizontalement et espacées
- [ ] Le bouton "Suivre" est visible et réagit au tap

---

### Résumé des concepts utilisés

| Concept | Où |
|---|---|
| `flex: 1` + `justifyContent/alignItems` | Centrage global et dans la carte |
| `borderRadius = width / 2` | Avatar rond |
| `flexDirection: 'row'` | Rangée de statistiques |
| `justifyContent: 'space-around'` | Espacement égal des stats |
| `TouchableOpacity` | Bouton avec feedback visuel |
| `elevation` / `shadow*` | Ombre portée multi-plateforme |
| `StyleSheet.create` | Styles typés et optimisés |
