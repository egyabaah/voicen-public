import React from 'react';
import { useRouter, useLocalSearchParams, router } from 'expo-router';
import { Alert, Text, View } from 'react-native';
import PDFViewer from '../pdf-viewer';
import TextViewer from '../text-viewer';
import { useEffect, useState } from 'react';
import BookService from '@/src/data/wmdb/services/BookService';
import Book from '@/src/data/wmdb/models/Book';
import { BookFields } from '@/src/data/wmdb/enums/ModelFields';
import { MimeTypes } from '@/src/types/mimeTypes';
import { useMMKVString } from 'react-native-mmkv';
import { CURRENT_BOOK_ID_STORAGE_KEY, IS_TTS_INITIALIZED_STORAGE_KEY } from '@/src/components/others/constants';
import storage from '@/src/data/rnmmkv/storage';
import ServiceManager from '@/src/services/ServiceManager';
import FileService from '@/src/services/io/FileService';
import { useSync } from '@/src/components/contexts/SyncContext';
import { useModal } from '@/src/components/contexts/ModalContext';
import { useTranslation } from 'react-i18next';
import initializePlayersAsync from '@/src/services/playback/initializeEngines';
import { AppDispatch, RootState } from '@/src/state/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { initializeTrackPlayer } from '@/src/state/redux/player/playerSlice';

export default function DocumentViewer() {
  const { id } = useLocalSearchParams();  // Get dynamic document ID from URL
  const { t } = useTranslation();

  const {showLoading, hideLoading, showAlert, hideAlert} = useModal();

  const bookId = Array.isArray(id) ? id[0] : id;
  const [currentBook, setCurrentBook] = useMMKVString(CURRENT_BOOK_ID_STORAGE_KEY, storage);
  const playbackService = ServiceManager.getService("PlaybackService");
  const { enqueueFileDownload } = useSync();


  const [book, setBook] = useState<Book | null>(null);

  const dispatch = useDispatch<AppDispatch>();

  const isPlayerInitialized = useSelector((state: RootState) => state.player.isTrackPlayerInitialized);


  function showLoadingModal() {
    showLoading({
      loadingText: t("player.loading_modal_text"),
      disableClosePressable: false,
      onDismissModal: navigateBack
    });
  }

  const checkIfFileExistsLocally = async (path: string | null) => {
    if (!path) {
      return false;
    }
    const bookExists = await FileService.exists(path);
    return bookExists;
  };

  const navigateBack = () => {
    if (router.canGoBack()){
      router.back();
      hideLoading();
    }
  };

  const fetchBook = async () => {
    const fetchedBook = await BookService.getBookById(bookId);
    if (!fetchedBook) {
      // Throw error
      // Alert.alert("Error", "Document not found.");
      showAlert({
        title: "Error", 
        message: "Document not found.",
        confirmText: "OK",
      });
      navigateBack();
      return;
    }
    const bookExistsLocally = await checkIfFileExistsLocally(fetchedBook[BookFields.LOCAL_PATH]);
    if (!bookExistsLocally) {
      await BookService.updateBook(bookId, { [BookFields.LOCAL_PATH]: null });
      enqueueFileDownload(fetchedBook[BookFields.ID])
      // Alert.alert("ATTENTION", "Sorry, file not downloaded yet. Please try again later.");
      showAlert({
        title: "ATTENTION", 
        message: "Sorry, file not downloaded yet. Please try again later.",
        confirmText: "OK",
      });
      navigateBack();
      return;
    }
    setBook(fetchedBook);
    // setCurrentBook(bookId);
    if (bookId !== currentBook) {
      await playbackService.stop();
      // storage.delete(CURRENT_BOOK_ID_STORAGE_KEY);
      setCurrentBook(bookId);
    }
  };

  const initializePlayers = async () => {
    try {
        if (!isPlayerInitialized) {
          dispatch(initializeTrackPlayer());
        }
    } catch (error) {
        console.error('Error initializing TTS:', error);
        // Reset the flag if initialization fails
        throw error;
    }
  };

  
  // Fetch the book data using the bookId (from your BookService)
  useEffect(() => {
    const initialize = async () => {
        try {
            showLoadingModal();
            // Wait for both initialization and book fetch to complete
            await Promise.all([
                initializePlayers(),
                fetchBook()
            ]);
        } catch (error) {
            console.error('Error during initialization:', error);
            // Handle initialization error (e.g., show error message)
        } finally {
            hideLoading();
        }
    };

    initialize();
  }, [bookId]);

  // Function to update last read page
  const handleUpdateWordCount = async (wordCount: number, lastParsedPage: number) => {
    if (book) {
      await BookService.updateBook(book.id, { 
        [BookFields.WORD_COUNT]: (book[BookFields.WORD_COUNT] ?? 0) + wordCount,
        [BookFields.LAST_PARSED_PAGE]: lastParsedPage
      });
    }
  };

  // Function to update last read sentence
  const handleUpdateLastReadDetails = async (pageNumber: number, sentenceIndex: number) => {
    if (book) {
      await BookService.updateBook(book.id, { 
        [BookFields.LAST_READ_PAGE]: pageNumber, 
        [BookFields.LAST_READ_SENTENCE]: sentenceIndex,
        [BookFields.LAST_READ_AT]: new Date()
      });
    }
  };

  // if (!book) return <Text>Loading...</Text>;  // Handle loading state
  if (!book) return <></>;  // Handle loading state
  
  // TODO: Get document from wmdb using documentId then use file type to do routing
  // Determine whether it's a PDF or text-based document.
  const isPdf = book[BookFields.FILE_TYPE] === MimeTypes.PDF;  // Assuming the document ID has file extension

  return (
    <View style={{flex: 1}}>
      {isPdf ? (
        <PDFViewer 
          bookId={bookId} 
          uri={book.localPath!} 
          totalPageCount={book[BookFields.TOTAL_PAGES] || undefined} 
          language={book[BookFields.LANGUAGE] || undefined}
        />
      ) : (
        <TextViewer 
          bookId={bookId} 
          uri={book.localPath!} 
          totalPageCount={book[BookFields.TOTAL_PAGES] || undefined} 
          language={book[BookFields.LANGUAGE] || undefined}
        />
      )}
    </View>
  );
}
