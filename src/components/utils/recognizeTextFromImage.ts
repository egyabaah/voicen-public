import TextRecognition, {
  TextRecognitionScript,
} from '@react-native-ml-kit/text-recognition';

export default async function recognizeTextFromImage(filePath: string) {
    // TODO: Always round the angle
        const result = await TextRecognition.recognize(filePath);
        return result;
}