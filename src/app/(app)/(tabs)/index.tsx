import { Image, StyleSheet, Platform } from 'react-native';

import HomeScreen from '@/src/components/screens/HomeScreen';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Routes } from '@/src/types/Enums';
import { initializeSampleBookForNewUser } from '../../../services/firstTimeUserInitializer';

export default function Home() {
  // Open intent filePath param
  const { filePath } = useLocalSearchParams();
  useEffect(() => {
    // console.log("FILE PATH PARAM RECEIVED IN HOME:", filePath);
    if (filePath) {
      let finalFilePath = Array.isArray(filePath) ? filePath[0] : filePath;
      // Handle the filePath as needed, e.g., navigate to a specific screen or process the file
      router.push({pathname: Routes.ADD, params: {filePath: finalFilePath}});
    }
    initializeSampleBookForNewUser()
  }, [filePath]);
  return (
    <HomeScreen/>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
