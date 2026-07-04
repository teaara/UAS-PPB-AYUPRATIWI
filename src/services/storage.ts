import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'IMAGE_DIARY';

export interface DiaryItem {
  id: string;

  image: string;

  title: string;

  content: string;

  location: string;

  latitude: number;

  longitude: number;

  date: string;
}

export const getDiaries = async (): Promise<DiaryItem[]> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);

    if (!json) return [];

    return JSON.parse(json);
  } catch (error) {
    console.log('getDiaries Error :', error);
    return [];
  }
};

export const getDiaryById = async (
  id: string
): Promise<DiaryItem | undefined> => {
  try {
    const diaries = await getDiaries();

    return diaries.find((item) => item.id === id);
  } catch (error) {
    console.log(error);
    return undefined;
  }
};

export const saveDiary = async (
  diary: DiaryItem
): Promise<void> => {
  try {
    const diaries = await getDiaries();

    diaries.unshift(diary);

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(diaries)
    );
  } catch (error) {
    console.log('saveDiary Error :', error);
  }
};

export const updateDiary = async (
  diary: DiaryItem
): Promise<void> => {
  try {
    const diaries = await getDiaries();

    const updated = diaries.map((item) =>
      item.id === diary.id ? diary : item
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );
  } catch (error) {
    console.log('updateDiary Error :', error);
  }
};

export const deleteDiary = async (
  id: string
): Promise<void> => {
  try {
    const diaries = await getDiaries();

    const filtered = diaries.filter(
      (item) => item.id !== id
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(filtered)
    );
  } catch (error) {
    console.log('deleteDiary Error :', error);
  }
};

export const clearDiary = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.log(error);
  }
};