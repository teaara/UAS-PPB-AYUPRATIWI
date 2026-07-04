import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import RootStack from './src/navigation/RootStack';
import { DiaryProvider } from './src/context/DiaryContext';

export default function App() {
  return (
    <DiaryProvider>
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </DiaryProvider>
  );
}