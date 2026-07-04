import React, { createContext, useContext, useState } from 'react';

export interface DiaryItem {
  id: string;
  image: string;
  latitude: number;
  longitude: number;
  location: string;
  diary: string;
  createdAt: string;
}

interface DiaryContextType {
  diaries: DiaryItem[];
  addDiary: (item: DiaryItem) => void;
  updateDiary: (id: string, diary: string) => void;
  deleteDiary: (id: string) => void;
}

const DiaryContext = createContext<DiaryContextType | undefined>(undefined);

export function DiaryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [diaries, setDiaries] = useState<DiaryItem[]>([]);

  const addDiary = (item: DiaryItem) => {
    setDiaries((prev) => [item, ...prev]);
  };

  const updateDiary = (id: string, diary: string) => {
    setDiaries((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              diary,
            }
          : item
      )
    );
  };

  const deleteDiary = (id: string) => {
    setDiaries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <DiaryContext.Provider
      value={{
        diaries,
        addDiary,
        updateDiary,
        deleteDiary,
      }}
    >
      {children}
    </DiaryContext.Provider>
  );
}

export function useDiary() {
  const context = useContext(DiaryContext);

  if (!context) {
    throw new Error('useDiary harus berada di dalam DiaryProvider');
  }

  return context;
}