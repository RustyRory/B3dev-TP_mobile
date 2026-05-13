import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';

export default function ProfileCard() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Image
          source={{ uri: 'data:image/jpeg;base64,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' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Damien P</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>42</Text>
            <Text style={styles.statLabel}>posts</Text>
          </View>
          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>1k2</Text>
            <Text style={styles.statLabel}>followers</Text>
          </View>
          <View style={styles.statBlock}>
            <Text style={styles.statNumber}>380</Text>
            <Text style={styles.statLabel}>following</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Suivre</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card:{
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
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,      // = width / 2
        marginBottom: 16,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 24,
    },

    statBlock: {
        alignItems: 'center',
    },

    statNumber: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1a1a1a',
    },

    statLabel: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
    button: {
        backgroundColor: '#6C63FF',
        paddingHorizontal: 40,
        paddingVertical: 12,
        borderRadius: 24,        // très arrondi = style "pill"
    },

    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },

});
