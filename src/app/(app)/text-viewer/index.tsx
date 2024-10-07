import { TDocumentViewerProps } from '@/src/types/props';
import { Text, View } from 'react-native';

export default function TextViewer({ documentId }: TDocumentViewerProps) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Displaying text document: {documentId}</Text>
      {/* Add your text rendering logic here */}
    </View>
  );
}