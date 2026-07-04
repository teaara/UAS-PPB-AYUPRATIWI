import React, { useCallback, useState } from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Text,
  Dimensions,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { DiaryItem, getDiaries } from '../services/storage';

const { width } = Dimensions.get('window');
const SPACING = 12;
const NUM_COLUMNS = 2;
const ITEM_SIZE = (width - SPACING * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

export default function GalleryScreen({ navigation }: any) {
  const [diaries, setDiaries] = useState<DiaryItem[]>([]);

  const loadData = async () => {
    const data = await getDiaries();
    // Terbaru di atas
    const sorted = [...data].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setDiaries(sorted);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  if (diaries.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.headerCard}>
          <Text style={styles.headerTitle}>Galeri Diary</Text>
          <Text style={styles.headerSubtitle}>0 kenangan tersimpan</Text>
        </View>

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📷</Text>
          <Text style={styles.emptyText}>Belum ada foto</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>Galeri Diary</Text>
        <Text style={styles.headerSubtitle}>
          {diaries.length} kenangan tersimpan
        </Text>
      </View>

      <FlatList
        data={diaries}
        keyExtractor={(item) => item.id}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
  <TouchableOpacity
    style={styles.item}
    activeOpacity={0.9}
    onPress={() =>
      navigation.navigate('Detail', {
        id: item.id,
      })
    }
  >
    <Image
      source={{ uri: item.image }}
      style={styles.image}
    />

    <View style={styles.info}>
      <Text style={styles.title} numberOfLines={1}>
        {item.title || 'Tanpa Judul'}
      </Text>

      <Text style={styles.date}>
        📅 {formatDate(item.date)}
      </Text>
    </View>
  </TouchableOpacity>
)}
      />
    </View>
  );
}

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c56c8a',
  },

  headerCard: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingTop: 24,
    paddingBottom: 20,
    paddingHorizontal: 20,
    marginBottom: 16,

    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#c56c8a',
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },

  list: {
    paddingHorizontal: SPACING,
    paddingBottom: 20,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: SPACING,
  },

  item: {
    width: ITEM_SIZE,
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',

    elevation: 5,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  image: {
    width: '100%',
    height: ITEM_SIZE,
  },

  info: {
    padding: 10,
  },

  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },

  date: {
    marginTop: 6,
    fontSize: 12,
    color: '#666',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyIcon: {
    fontSize: 32,
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 15,
    color: '#f5dbe4',
  },
});