import { TDocumentViewerProps } from '@/src/types/props';
import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Button, Text, View, ActivityIndicator } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import * as FileSystem from 'expo-file-system';
import * as RNFS from '@dr.pogodin/react-native-fs';
import { SupportedMimeTypes } from '@/src/types/mimeTypes';

// Constants
const CHUNK_SIZE = 100; // 1MB per chunk
const ENCODING = 'utf8';
const MAX_CHUNKS_IN_MEMORY = 5; // Only keep 5 chunks in memory (current + 2 before + 2 after)

const LargeTextFileViewer = ({ fileUri }: { fileUri: string }) => {
  const [fileContentChunks, setFileContentChunks] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [offset, setOffset] = useState<number>(0);
  const [fileSize, setFileSize] = useState<number | null>(null);
  const flashListRef = useRef<FlashList<string>>(null)

  useEffect(() => {
    const loadFileSize = async () => {
      try {
        // Expo  File System
        const fileInfo = await FileSystem.getInfoAsync(fileUri);
        if (fileInfo.exists) {
          setFileSize(fileInfo.size); // Get file size
        }
        // RNFS code
        // const fileExists = await RNFS.exists(fileUri);
        // if (fileExists){
        //   const fileInfo = await RNFS.stat(fileUri);
        //   setFileSize(fileInfo.size);
        // }
      } catch (error) {
        console.error('Error getting file info:', error);
      }
    };
    // flashListRef.current.

    loadFileSize();
  }, [fileUri]);

  // Function to load file chunks
  const loadFileChunk = async () => {
    try {
      const fileExists = await RNFS.exists(fileUri);
      // let file = await RNFS.pickFile({mimeTypes: Object.values(SupportedMimeTypes)})
      // // const results = await RNFS.copyFile(file[0], RNFS.DocumentDirectoryPath)
      // // let folder = await RNFS.readdir(RNFS.DocumentDirectoryPath)
      // let folder = await RNFS.readdir(RNFS.DocumentDirectoryPath);
      // console.log("file: ", file)
      // console.log("FILE EXISTS: ", fileExists)
      // console.log("FILE FOLDER ", folder)

      // RNFS
      const chunk = await RNFS.read(
        fileUri, 
        CHUNK_SIZE,
        offset,
        ENCODING
      )
      
      // Expo FileSystem Alternative NB: Chunk does not work for utf-8 here
      // const chunk = await FileSystem.readAsStringAsync(fileUri, {
      //   encoding: ENCODING,
      //   position: offset,
      //   length: CHUNK_SIZE,
      // });
      console.log('File chunk:', chunk);
      
      // Manage memory by keeping only a limited number of chunks
      setFileContentChunks((prevChunks) => {
        // Trim the chunk list to fit the window (MAX_CHUNKS_IN_MEMORY)
        const updatedChunks = [...prevChunks, chunk];
        if (updatedChunks.length > MAX_CHUNKS_IN_MEMORY) {
          updatedChunks.shift(); // Remove the oldest chunk if we've exceeded the limit
        }
        return updatedChunks;
      });

      setOffset(prev => prev + CHUNK_SIZE); // Update the offset
    } catch (error) {
      console.error('Error reading file:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fileSize && offset === 0) {
      loadFileChunk(); // Initial load for the first chunk
    }
  }, [fileSize]);

  const renderItem = ({ item }: { item: string }) => {
    return (
      <View style={styles.chunkContainer}>
        {/* The chunk is rendered with formatting preserved */}
        <Text style={styles.text}>{item}</Text>
      </View>
    );
  };

  if (loading && offset === 0) {
    return <ActivityIndicator size="large" color="#245F96" />;
  }

  return (
    <View style={styles.container}>
      <FlashList
        data={fileContentChunks}
        renderItem={renderItem}
        // keyExtractor={(item, index) => index.toString()}
        estimatedItemSize={200}
        ref={flashListRef}
        onEndReached={() => {
          if (offset < (fileSize || 0)) {
            loadFileChunk();
          }
        }}
        onEndReachedThreshold={0.1} // Trigger loading more when reaching 10% of the list
      />
      {offset < (fileSize || 0) && (
        <Button title="Load More" onPress={loadFileChunk} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'green',
    width: '100%',
  },
  chunkContainer: {
    padding: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: "red"
  },
});

// export default LargeTextFileViewer;

export default function TextViewer({ bookId: documentId, uri }: TDocumentViewerProps) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Displaying text document: {documentId}</Text>
      <LargeTextFileViewer fileUri={uri} />
      {/* Add your text rendering logic here */}
    </View>
  );
}