import NoteDetailScreen from '@/src/components/screens/NoteDetailScreen';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';

export default function NoteViewer() {
  const { id } = useLocalSearchParams();  // Get dynamic document ID from URL
  const noteId = Array.isArray(id) ? id[0] : id;
  
  const navigateBack = () => {
    router.back();
  };

  // if (!book) return <Text>Loading...</Text>;  // Handle loading state
  if (!noteId) return <></>;  // Handle loading state
  
  // TODO: Get document from wmdb using documentId then use file type to do routing
  // Determine whether it's a PDF or text-based document.

  return (
    <NoteDetailScreen noteId={noteId}/>
  );
}
