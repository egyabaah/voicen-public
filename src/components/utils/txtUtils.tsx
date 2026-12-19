import * as FileSystem from 'expo-file-system';
import * as RNFS from '@dr.pogodin/react-native-fs';
import { TXT_CHUNK_SIZE, TXT_ENCODING } from '../others/constants';

// Function to load file chunks
export const loadFileChunk = async (fileUri: string, offset: number) => {
    try {
      const fileExists = await RNFS.exists(fileUri);
      const fileSize = await RNFS.stat(fileUri).then(stats => stats.size);

      const start = offset * TXT_CHUNK_SIZE;
      const remaining = fileSize - start;
      const length = remaining < TXT_CHUNK_SIZE ? remaining : TXT_CHUNK_SIZE;

      // RNFS
      const chunk = await RNFS.read(
        fileUri, 
        length,
        start,
        TXT_ENCODING
      )
      
      // Expo FileSystem Alternative NB: Chunk does not work for utf-8 here
      // const chunk = await FileSystem.readAsStringAsync(fileUri, {
      //   encoding: ENCODING,
      //   position: offset,
      //   length: CHUNK_SIZE,
      // });
      
        return chunk
    } catch (error) {
      console.error('Error reading file:', error);
    } finally {
    }
  };