import * as FileSystem from 'expo-file-system';
import * as RNFS from '@dr.pogodin/react-native-fs';
import { TXT_CHUNK_SIZE, TXT_ENCODING } from '../others/constants';





// Function to load file chunks
export const loadFileChunk = async (fileUri: string, offset: number) => {
    try {
      // console.log("FILE EXISTS: ", fileUri)
      const fileExists = await RNFS.exists(fileUri);
      // let file = await RNFS.pickFile({mimeTypes: Object.values(SupportedMimeTypes)})
      // // const results = await RNFS.copyFile(file[0], RNFS.DocumentDirectoryPath)
      // // let folder = await RNFS.readdir(RNFS.DocumentDirectoryPath)
      // let folder = await RNFS.readdir(RNFS.DocumentDirectoryPath);
      // console.log("file: ", file)
      // console.log("FILE EXISTS: ", fileUri)
      // console.log("FILE FOLDER ", folder)
      const fileSize = await RNFS.stat(fileUri).then(stats => stats.size);

      const start = offset * TXT_CHUNK_SIZE;
      const remaining = fileSize - start;
      const length = remaining < TXT_CHUNK_SIZE ? remaining : TXT_CHUNK_SIZE;
      // console.log("FILE SIZE: ", fileSize);
      // console.log("START: ", start);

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
      
      // console.log('File chunk:', chunk);
      
      // Manage memory by keeping only a limited number of chunks
    //   setFileContentChunks((prevChunks) => {
    //     // Trim the chunk list to fit the window (MAX_CHUNKS_IN_MEMORY)
    //     const updatedChunks = [...prevChunks, chunk];
    //     if (updatedChunks.length > MAX_CHUNKS_IN_MEMORY) {
    //       updatedChunks.shift(); // Remove the oldest chunk if we've exceeded the limit
    //     }
    //     return updatedChunks;
    //   });

        return chunk
    //   setOffset(prev => prev + CHUNK_SIZE); // Update the offset
    } catch (error) {
      console.error('Error reading file:', error);
    } finally {
    //   setLoading(false);
    }
  };