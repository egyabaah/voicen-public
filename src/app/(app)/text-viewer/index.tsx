import { TXT_CHUNK_SIZE } from '@/src/components/others/constants';
import TxtViewerScreen from '@/src/components/screens/TxtViewerWebScreen';
import { TDocumentViewerProps } from '@/src/types/props';
import * as RNFS from '@dr.pogodin/react-native-fs';
import React, { useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';


export default function TextViewer({ bookId, uri }: TDocumentViewerProps) {
  const fileSize = useRef<number>(0);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const loadFileSize = async () => {
    try {
      // Expo  File System
      // const fileInfo = await FileSystem.getInfoAsync(uri);
      // console.log(fileInfo);
      // if (fileInfo.exists) {
      //   const pagesCount = Math.ceil(fileInfo.size / TXT_CHUNK_SIZE);
      //   // setFileSize(pagesCount); // Get file size
      //   fileSize.current = pagesCount;
      //   documentProcessor.setTotalPageCount(pagesCount);
      //   setPagesData(Array(pagesCount).fill(null));
      //   // pagesHeight.current = Array(pagesCount).fill(0);
        
      // }
      // RNFS code
      const fileExists = await RNFS.exists(uri);
      if (fileExists){
        const fileInfo = await RNFS.stat(uri);
        fileSize.current = fileInfo.size;
        const pagesCount = Math.ceil(fileInfo.size / TXT_CHUNK_SIZE);
        fileSize.current = pagesCount;
        setPageCount(pagesCount);
      }
      // const fileExists = await RNFS.exists(fileUri);
    } catch (error) {
      console.error('Error getting file info: ', error);
    }
  };
  useEffect(() => {
    loadFileSize();
  }, []);

  if (pageCount === null) {
    return <Text>Loading...</Text>
  }
  return <TxtViewerScreen bookId={bookId} uri={uri} pageCount={pageCount}/>
}