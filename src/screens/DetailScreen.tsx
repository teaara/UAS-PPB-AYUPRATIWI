import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Modal,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import {
  DiaryItem,
  getDiaryById,
  updateDiary,
  deleteDiary,
} from '../services/storage';

const { width, height } = Dimensions.get('window');
const IMAGE_COLUMN_WIDTH = width * 0.4;

export default function DetailScreen({ route, navigation }: any) {
  const { id } = route.params;

  const [diary, setDiary] = useState<DiaryItem | null>(null);
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);

  const loadDiary = async () => {
    const data = await getDiaryById(id);

    if (data) {
      setDiary(data);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadDiary();
    }, [])
  );

  const save = async () => {
    if (!diary) return;

    await updateDiary(diary);

    Alert.alert('Berhasil', 'Diary berhasil disimpan');
  };

  const remove = () => {
    Alert.alert(
      'Hapus Diary',
      'Yakin ingin menghapus foto ini?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            await deleteDiary(id);

            navigation.goBack();
          },
        },
      ]
    );
  };

  if (!diary) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Tombol back melayang di atas foto */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>‹</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        {/* KOLOM KIRI: Foto */}
        <View style={styles.imageColumn}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setIsImageFullscreen(true)}
            style={styles.imageWrapper}
          >
            <Image source={{ uri: diary.image }} style={styles.image} />
            <View style={styles.imageOverlay}>
              <Text style={styles.imageOverlayText}>🔍 Perbesar</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* KOLOM KANAN: Form & Info */}
        <ScrollView
          style={styles.formColumn}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.formColumnContent}
        >
          <Text style={styles.label}>Judul</Text>
          <TextInput
            style={styles.input}
            value={diary.title}
            onChangeText={(text) =>
              setDiary({
                ...diary,
                title: text,
              })
            }
            placeholder="Judul diary"
          />

          <Text style={styles.label}>Diary</Text>
          <TextInput
            style={styles.textarea}
            multiline
            value={diary.content}
            onChangeText={(text) =>
              setDiary({
                ...diary,
                content: text,
              })
            }
            placeholder="Tulis ceritamu..."
          />

          {/* Info tambahan - minimalis, tanpa box */}
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>📍</Text>
              <Text style={styles.infoText}>{diary.location || '-'}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>🌐</Text>
              <Text style={styles.infoText}>
                {diary.latitude}, {diary.longitude}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>🕒</Text>
              <Text style={styles.infoText}>{formatDate(diary.date)}</Text>
            </View>
          </View>

          {/* Tombol aksi */}
          <TouchableOpacity style={styles.saveButton} onPress={save}>
            <Text style={styles.buttonText}>💾 Simpan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} onPress={remove}>
            <Text style={styles.buttonText}>🗑️ Hapus</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Modal foto full screen */}
      <Modal
        visible={isImageFullscreen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsImageFullscreen(false)}
      >
        <StatusBar hidden />
        <View style={styles.fullscreenContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setIsImageFullscreen(false)}
          >
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>

          <Image
            source={{ uri: diary.image }}
            style={styles.fullscreenImage}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </View>
  );
}

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  row: {
    flex: 1,
    flexDirection: 'row',
  },

  imageColumn: {
    width: IMAGE_COLUMN_WIDTH,
  },

  imageWrapper: {
    flex: 1,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  imageOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignItems: 'center',
  },

  imageOverlayText: {
    color: '#fff',
    fontSize: 12,
  },

  backButton: {
    position: 'absolute',
    top: 44,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  backButtonText: {
    color: '#fff',
    fontSize: 26,
    lineHeight: 26,
    marginTop: -2,
  },

  formColumn: {
    flex: 1,
    backgroundColor: '#fff',
  },

  formColumnContent: {
    padding: 18,
    paddingTop: 90, // beri ruang agar tidak tertutup tombol back
    paddingBottom: 30,
  },

  label: {
    marginTop: 12,
    fontWeight: '700',
    fontSize: 14,
    color: '#333',
  },

  input: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },

  textarea: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    minHeight: 120,
    textAlignVertical: 'top',
    fontSize: 15,
    backgroundColor: '#fafafa',
  },

  infoSection: {
    marginTop: 20,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  infoIcon: {
    fontSize: 14,
    marginRight: 8,
    width: 20,
  },

  infoText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
  },

  saveButton: {
    marginTop: 20,
    backgroundColor: '#c56c8a',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  deleteButton: {
    marginTop: 10,
    backgroundColor: '#a54c6a',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  fullscreenContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fullscreenImage: {
    width,
    height,
  },

  closeButton: {
    position: 'absolute',
    top: 44,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  closeButtonText: {
    color: '#fff',
    fontSize: 20,
  },
});