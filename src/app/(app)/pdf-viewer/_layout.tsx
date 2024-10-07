import { Stack } from 'expo-router';

export default function PdfViewerLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" 
      options={{
         title: 'PDF Viewer',
         headerShown: false
        }} 
    />
    </Stack>
  );
}
