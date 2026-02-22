import { AUDIO_CACHE_MAX_BYTES, AUDIO_CACHE_MIN_FREE_BYTES, B64_ENCODING, DOCUMENTS_BUCKET, SUPABASE_STORAGE_URL, TTS_BUCKET } from "@/src/components/others/constants";
import { writeFile } from "@dr.pogodin/react-native-fs";
import supabaseApi from "../api/axios";
import FileService from "./FileService";
import axios, { CancelTokenSource, AxiosError } from 'axios';
import { Platform } from "react-native";
import { convertOggToCaf, convertOggToM4a } from "../ffmpeg/AudioProcessor";
import { enforceAudioStorageLimit } from './FileService';

type DownloadOptions = {
  onProgress?: (progress: number) => void;
  retries?: number;
  cancelToken?: CancelTokenSource;
}

type TtsDownloadParams = {
  remoteFilepath: string;
//   userId: string;
  isJson?: boolean;
  options?: DownloadOptions;
}

/**
 * Downloads TTS content from Supabase storage and saves it locally.
 * Supports JSON payloads and audio blobs with retry and cancellation options.
 */
export async function downloadTtsFromSupabase({ remoteFilepath, isJson = false, options = {} }: TtsDownloadParams): Promise<{ path: string; }> {
  const {
    onProgress,
    retries = 2,
    cancelToken,
  } = options;

  const audioFilesDir = await FileService.getAudioFilesDir();
  const filename = remoteFilepath.split('/').pop() || '';
  let localPath = `${audioFilesDir}${filename}`;
  const downloadUrl = `/${SUPABASE_STORAGE_URL}/${TTS_BUCKET}/${remoteFilepath}`;

  let attempts = 0;

  while (attempts <= retries) {
    try {
      const { data } = await supabaseApi.get(downloadUrl, {
        responseType: isJson ? 'json' : 'blob',
        cancelToken: cancelToken?.token,
        timeout: 20000,
        // onDownloadProgress(progressEvent) {
        //   if (onProgress && progressEvent.progress) {
        //     onProgress(progressEvent.progress);
        //   }
        // },
      });

      // console.log("DATA: ", data)

      if (isJson) {
        const jsonContent = typeof data === 'string' ? JSON.parse(data) : data;
        await writeFile(localPath, JSON.stringify(jsonContent), 'utf8');
        return { path: localPath };
      } else {
        const blob = data as Blob;
        // Converts response blob to base64 so it can be saved through RNFS writeFile.
        const base64Data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });        
        // Enforce storage limit after successful audio download
        await enforceAudioStorageLimit(AUDIO_CACHE_MAX_BYTES, AUDIO_CACHE_MIN_FREE_BYTES);
        const base64Content = base64Data.split(',')[1];
        await writeFile(localPath, base64Content, B64_ENCODING);
        // console.log("Downloaded file:", localPath);
        if (Platform.OS === "ios") {
          localPath = await convertOggToCaf(filename);
          // localPath = await convertOggToM4a(filename);
        }
        return { path: localPath };
      }
    } catch (err: any) {
      if (axios.isCancel(err)) {
        console.warn("Download cancelled.");
        throw err;
      }

      if (++attempts > retries) {
        console.error(`Download failed after ${retries} retries:`, err);
        if (err instanceof AxiosError) {
          const errorMessage =  `Axios Download failed: ${err.response?.status} ${err.response?.statusText}: ${err.response?.data}, ${remoteFilepath}` || err.message ; 
          // console.error(`Axios Download failed:`, err.toJSON());
          throw new Error(errorMessage)
        }
        throw err;
      }

      console.warn(`Retrying download... (Attempt ${attempts}/${retries})`);
    }
  }

  throw new Error("Download failed unexpectedly.");
}
