import { TXT_CHUNK_SIZE } from '@/src/components/others/constants';
import TxtViewerScreen from '@/src/components/screens/TxtViewerWebScreen';
import { BookFields } from '@/src/data/wmdb/enums/ModelFields';
import BookService from '@/src/data/wmdb/services/BookService';
import { TBaseDocumentViewerProps } from '@/src/types/props';
import * as RNFS from '@dr.pogodin/react-native-fs';
import React, { useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';

export default function TextViewer({ bookId, uri, totalPageCount }: TBaseDocumentViewerProps) {
  const fileSize = useRef<number>(0);
  const [pageCount, setPageCount] = useState<number | null>(totalPageCount ?? null);
  const loadFileSize = async () => {
    try {
        
      const fileExists = await RNFS.exists(uri);
      if (fileExists){
        const fileInfo = await RNFS.stat(uri);
        fileSize.current = fileInfo.size;
        const pagesCount = Math.ceil(fileInfo.size / TXT_CHUNK_SIZE);
        fileSize.current = pagesCount;
        await BookService.updateBook(bookId, { [BookFields.TOTAL_PAGES]: pagesCount });
        setPageCount(pagesCount);
      }
    } catch (error) {
      console.error('Error getting file info: ', error);
    }
  };
  useEffect(() => {
    const fetchFileSize = async () => {
      if (!pageCount || pageCount < 0) {
        await loadFileSize();
      }
    };
    fetchFileSize();
  }, []);

  if (pageCount === null) {
    return <></>
  }
  return <TxtViewerScreen bookId={bookId} uri={uri} pageCount={pageCount}/>
}