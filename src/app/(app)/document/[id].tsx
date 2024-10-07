import { useRouter, useLocalSearchParams } from 'expo-router';
// import PdfViewer from '../pdf-viewer';
import PDFViewer from '../pdf-viewer';
import TextViewer from '../text-viewer';

export default function DocumentViewer() {
  const { id } = useLocalSearchParams();  // Get dynamic document ID from URL
  // Ensure documentId is a string
  const documentIdString = Array.isArray(id) ? id[0] : id;
  const router = useRouter();
  
  // TODO: Get document from wmdb using documentId then use file type to do routing
  // Determine whether it's a PDF or text-based document.
  const isPdf = documentIdString.endsWith('.pdf');  // Assuming the document ID has file extension

  return (
    <>
      {isPdf ? (
        <PDFViewer documentId={documentIdString} />
      ) : (
        <TextViewer documentId={documentIdString} />
      )}
    </>
  );
}
