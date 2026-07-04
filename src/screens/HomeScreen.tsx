import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>💗 Diary Moment</Text>

      <View style={styles.column}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Camera')}
        >
          <Text style={styles.icon}>🌸</Text>
          <Text style={styles.cardTitle}>Kamera</Text>
          <Text style={styles.cardSub}>Ambil Gambar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Gallery')}
        >
          <Text style={styles.icon}>🖼️</Text>
          <Text style={styles.cardTitle}>Galeri</Text>
          <Text style={styles.cardSub}>Lihat Gambar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFE4EC',
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#D6336C',
    textAlign: 'center',
    marginBottom: 40,
  },

  column: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 30,
    alignItems: 'center',
    marginBottom: 20,

    shadowColor: '#D6336C',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 5,
  },

  icon: {
    fontSize: 50,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D6336C',
  },

  cardSub: {
    marginTop: 8,
    fontSize: 14,
    color: '#A65B7A',
  },
});