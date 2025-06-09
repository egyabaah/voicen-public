import FileService from '@/src/services/io/FileService';
import TextRecognition, { TextRecognitionScript } from '@react-native-ml-kit/text-recognition';

export default async function recognizeTextFromImage(filePath: string) {
    // TODO: Always round the angle
    // const fileResult = await FileService.pickAndMoveDocument();
    // if (fileResult){
        const result = await TextRecognition.recognize(filePath);
        return result;
        // for (let i = 0; i < result.blocks.length; i++) {
        //     for (let k = 0; k < result.blocks[i].lines.length; k++) {
        //         console.log(result.blocks[i].lines[k].cornerPoints);
        //         console.log(result.blocks[i].lines[k].angle);
        //     }
        //     // console.log(result.blocks[i].lines);
        // }
        // console.log(result.blocks[0])
    // }
}