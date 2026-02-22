// /src/services/FFmpegHelper.ts
import * as RNFS from '@dr.pogodin/react-native-fs';
import FileService from '../io/FileService';
import { Platform } from 'react-native';

/**
 * Executes an FFmpeg command through FFmpegKit on supported platforms.
 */
async function execFFmpeg(command: string) {
  if (Platform.OS !== 'ios') {
    throw new Error('FFmpegKit is only available on iOS in this app');
  }
  const { FFmpegKit } = await import('ffmpeg-kit-react-native');
  return FFmpegKit.execute(command);
}

/**
 * Generates a silent audio file.
 * @param {number} durationInSeconds - Duration of the silent audio in seconds.
 * @param {string} outputPath - Path to save the generated audio file.
 * @returns {Promise} - Promise resolving to the result of FFmpeg command execution.
 */
export const generateEmptyAudio = async (durationInSeconds: number, outputPath: string): Promise<void> => {
  try {
    const audioFilesDir = await FileService.getAudioFilesDir();
    const path = `${audioFilesDir}${outputPath}`;
    // const command = `ffmpeg -f lavfi -t 180 -i anullsrc=r=48000:cl=mono -c:a libopus -b:a 16k ${path}`;
    const command = `-y -f lavfi -t ${durationInSeconds} -i anullsrc=r=48000:cl=mono -c:a libopus -b:a 32k ${path}`;
    
    const session = await execFFmpeg(command);
    const result = await session.getReturnCode();

    // Check the return code for success
    if (result.isValueSuccess()) {
      console.log('Empty audio file created successfully:', outputPath);
    } else {
      console.error('Error generating empty audio file:', result.getValue());
      throw new Error('FFmpeg execution failed');
    }
  } catch (error) {
    console.error('Error executing FFmpeg command:', error);
    throw error;
  }
};

/**
 * Generates a silent audio file.
 * @param {number} iP - file name of the .ogg file.
 * @returns {Promise} - Promise resolving to the result of FFmpeg command execution.
 */
export const convertOggToCaf = async (iP: string): Promise<string> => {
  try {
    const audioFilesDir = await FileService.getAudioFilesDir();
    const inputPath = `${audioFilesDir}${iP}`;
    const outputPath = `${audioFilesDir}${iP.split('.')[0]}.caf`;
    // const command = `ffmpeg -f lavfi -t 180 -i anullsrc=r=48000:cl=mono -c:a libopus -b:a 16k ${path}`;
    // const command = `-y -i ${inputPath} -c:a copy -vbr off ${outputPath}`;
    const command = `-y -i ${inputPath} -c:a libopus -ar 48000 -ac 1 -b:a 32k -vbr off ${outputPath}`;
    
    const session = await execFFmpeg(command);
    const result = await session.getReturnCode();

    // Check the return code for success
    if (result.isValueSuccess()) {
      console.log('Successfully converted .ogg to .caf:', inputPath, outputPath);
      await RNFS.unlink(inputPath);
      return outputPath
    } else {
      console.error('Error converting .ogg to .caf:', inputPath, result.getValue());
      throw new Error('FFmpeg execution failed');
    }
  } catch (error) {
    console.error('Error executing FFmpeg command:', error);
    throw error;
  }
};

/**
 * Converts an `.ogg` file to `.m4a` and removes the original source file.
 */
export const convertOggToM4a = async (iP: string): Promise<string> => {
  try {
    const audioFilesDir = await FileService.getAudioFilesDir();
    const inputPath = `${audioFilesDir}${iP}`;
    const outputPath = `${audioFilesDir}${iP.split('.')[0]}.m4a`;

    // Convert Opus (.ogg) to AAC (.m4a) for iOS compatibility
    // const command = `-y -i ${inputPath} -ac 1 -ar 48000 -c:a aac -b:a 64k ${outputPath}`;
    const command = `-y -i ${inputPath} -c:a aac -b:a 64k -ac 1 -ar 4800 ${outputPath}`;
    
    const session = await execFFmpeg(command);
    const result = await session.getReturnCode();

    if (result.isValueSuccess()) {
      console.log('Successfully converted .ogg to .m4a:', inputPath, outputPath);
      await RNFS.unlink(inputPath);
      return outputPath;
    } else {
      console.error('Error converting .ogg to .m4a:', inputPath, result.getValue());
      throw new Error('FFmpeg execution failed');
    }
  } catch (error) {
    console.error('Error executing FFmpeg command:', error);
    throw error;
  }
};

