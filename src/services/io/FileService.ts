import { MimeTypes, SupportedMimeTypes } from '@/src/types/mimeTypes';
import { TFileResult, TWordBoundary } from '@/src/types/types';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as RNFS from '@dr.pogodin/react-native-fs';
import { Platform } from 'react-native';
import { B64_ENCODING, TXT_CHUNK_SIZE, TXT_ENCODING } from '@/src/components/others/constants';
import { loadFileChunk } from '@/src/components/utils/txtUtils';
import { toByteArray } from 'react-native-quick-base64';
import * as MimeType from 'react-native-mime-types';




type TCustomResult = { uri: string, name: string, mimeType?: string};

const supportedMimeTypes = Object.values(SupportedMimeTypes) as string[];

const FileService = {
    /**
     * Picks a document (or uses a provided file path), copies it into app storage, and returns metadata.
     */
    pickAndMoveDocument: async (filePath?: string, onFilePicked?: ()=>void): Promise<TFileResult | null> => {
        try {
            let result: TCustomResult;
            if (filePath) {

                // const fileInfo = await FileSystem.getInfoAsync(filePath);
                const fileInfo = await RNFS.stat(filePath);
                // console.log(rs)
                // console.log("File info", fileInfo)

    
                if (!fileInfo) {
                // console.log("File does not exist");
                return null;
                }
                // NB: originalFilePath is not available on ios
                let realFilePath = Platform.OS === "android" ? fileInfo.originalFilepath : fileInfo.path;
                // const { originalFilepath } = fileInfo; 
                // console.log(fileInfo)

                const name = realFilePath.split('/').pop() || "Untitled"; // Extracts filename
                const mimeType = MimeType.lookup(realFilePath || '') || 'application/octet-stream'; // Guess MIME type

                result = { uri: filePath, name, mimeType };
            } else {
                const pickerResult = await DocumentPicker.getDocumentAsync({
                    type: supportedMimeTypes,
                    copyToCacheDirectory: false,
                    multiple: false,
                });
                if (pickerResult.canceled || !pickerResult.assets?.length) {
                    // console.log('User canceled or no file selected');
                    return null;
                }
                result = {...pickerResult.assets[0]}
            }
            onFilePicked?.();
            // TODO: Check if mimeType is in acceptable list 


            const { uri, name, mimeType } = result;

            if (!mimeType || !supportedMimeTypes.includes(mimeType)) {
                throw new Error(`FSPM02: Unsupported file type: ${mimeType}`);
            }
            const filesDir = await FileService.ensureFilesDirectoryExists();
            // const destinationUri = `${filesDir}${name}`;
            const destinationUri = await FileService.ensureUniqueFileName(filesDir, name);

            await RNFS.copyFile(uri, destinationUri);
            const fileInfo = await RNFS.stat(destinationUri);
            const { size, mtime } = fileInfo;

            // console.log(`File copied to: ${destinationUri}`);

            return {
                path: Platform.OS === "ios" ? `file://${destinationUri}` : destinationUri,
                name,
                size,
                mimeType,
                lastModified: mtime
            };
        } catch (error) {
            // console.error('Error moving file:', error);
            throw new Error(`FSPMD01: ${error}`);
        }
    },

    /**
     * Deletes a local file by absolute path.
     */
    deleteFile: async (fileUri: string): Promise<void> => {
        try {
            await RNFS.unlink(fileUri);
            // console.log(`File deleted: ${fileUri}`);
        } catch (error) {
            // console.error('Error deleting file:', error);
            throw new Error(`FSDD01: ${error}`);
        }
    },

    /**
     * Saves text content as a UTF-8 `.txt` file in app storage.
     */
    saveTextInputAsFile: async (content: string, fileName: string): Promise<TFileResult> => {
        try {
            const filesDir = await FileService.ensureFilesDirectoryExists();
            const destinationUri = `${filesDir}${fileName}.txt`;

            // Write the content to a file
            await RNFS.writeFile(destinationUri, content, 'utf8');

            // Get file information
            const fileInfo = await RNFS.stat(destinationUri);

            return {
                path: destinationUri,
                name: `${fileName}.txt`,
                size: fileInfo.size,
                lastModified: fileInfo.mtime,
                mimeType: MimeTypes.TXT,
            };
        } catch (error) {
            console.error('Error saving text input as file:', error);
            throw new Error(`FSSTIAF02: ${error}`);
        }
    },

    /**
     * Generates a collision-free filename within a target directory.
     */
    ensureUniqueFileName: async (filesDir: string, fileName: string): Promise<string> => {
        let uniqueFileName = fileName;
        let fullPath = `${filesDir}${uniqueFileName}`;
        let fileExists = await RNFS.exists(fullPath);
        let counter = 1;

        // Loop to find a unique file name
        while (fileExists) {
            const fileExtension = uniqueFileName.substring(uniqueFileName.lastIndexOf('.'));
            const baseName = uniqueFileName.substring(0, uniqueFileName.lastIndexOf('.'));
            uniqueFileName = `${baseName}(${counter})${fileExtension}`;
            fullPath = `${filesDir}${uniqueFileName}`;
            fileExists = await RNFS.exists(fullPath);
            counter++;
        }

        return fullPath;
    },

    /**
     * Ensures the native `files` directory exists and returns its path.
     */
    ensureFilesDirectoryExists: async (): Promise<string> => {
        const filesDir = `${RNFS.DocumentDirectoryPath}/files/`;
        const folderExists = await RNFS.exists(filesDir);
        if (!folderExists) {
            await RNFS.mkdir(filesDir);
        }
        return filesDir;
    },

    /**
     * Reads a PDF file chunk as base64 and returns it as a byte array.
     */
    loadPDFFileChunk: async (fileUri: string, start: number, end: number) => {
        try {
            // console.log("FILE EXISTS: ", fileUri)
            const fileExists = await RNFS.exists(fileUri);
            // let file = await RNFS.pickFile({mimeTypes: Object.values(SupportedMimeTypes)})
            // // const results = await RNFS.copyFile(file[0], RNFS.DocumentDirectoryPath)
            // // let folder = await RNFS.readdir(RNFS.DocumentDirectoryPath)
            // let folder = await RNFS.readdir(RNFS.DocumentDirectoryPath);
            // console.log("file: ", file)
            // console.log("FILE EXISTS: ", fileUri)
            // console.log("FILE FOLDER ", folder)
            //   const fileSize = await RNFS.stat(fileUri).then(stats => stats.size);

            const length = end - start;
            // console.log("START: ", start);

            // RNFS
            const chunk = await RNFS.read(
                fileUri,
                length,
                start,
                B64_ENCODING
            )

            // Expo FileSystem Alternative NB: Chunk does not work for utf-8 here
            // const chunk = await FileSystem.readAsStringAsync(fileUri, {
            //   encoding: ENCODING,
            //   position: offset,
            //   length: CHUNK_SIZE,
            // });

            //   console.log('File chunk:', chunk);

            // Manage memory by keeping only a limited number of chunks
            //   setFileContentChunks((prevChunks) => {
            //     // Trim the chunk list to fit the window (MAX_CHUNKS_IN_MEMORY)
            //     const updatedChunks = [...prevChunks, chunk];
            //     if (updatedChunks.length > MAX_CHUNKS_IN_MEMORY) {
            //       updatedChunks.shift(); // Remove the oldest chunk if we've exceeded the limit
            //     }
            //     return updatedChunks;
            //   });

            return toByteArray(chunk)
            //   setOffset(prev => prev + CHUNK_SIZE); // Update the offset
        } catch (error) {
            console.error('Error reading file:', error);
        }
    },

    /**
     * Returns whether a path exists in the local filesystem.
     */
    exists: async (path: string): Promise<boolean> => {
        const results = await RNFS.exists(path);
        return results;
    },

    /**
     * Removes local app-managed files and cache artifacts.
     */
    clearLocalFiles: async() => {
        try {
            // Clear documents directory
            // const files = await RNFS.readDir(RNFS.DocumentDirectoryPath);
            // await Promise.all(
            //     files.map(file => RNFS.unlink(file.path))
            // );

            // Delete audio and files directory : 
            // Deleting all files in document directory on iOS also deletes db and mmkv files too.
            const directoriesToDelete = [
                await FileService.getAudioFilesDir(),
                await FileService.ensureFilesDirectoryExists()
            ]
    
            for (const dir of directoriesToDelete) {
                try {
                    if (await RNFS.exists(dir)) {
                        await RNFS.unlink(dir);
                    }
                } catch (error) {
                    console.error(`Failed to delete directory ${dir}:`, error);
                }
            }
    
            // Clear cache directory
            const cacheFiles = await RNFS.readDir(RNFS.CachesDirectoryPath);
            await Promise.all(
                cacheFiles.map(file => RNFS.unlink(file.path))
            );
    
            console.log('Successfully cleared all local files and cache');
        } catch (error) {
            console.error('Error clearing local files:', error);
            throw error;
        }
    },

    /**
     * Ensures the audio directory exists and returns its absolute path.
     */
    async getAudioFilesDir() {
        const audioFilesDir = `${RNFS.DocumentDirectoryPath}/audio/`;
        const folderExists = await RNFS.exists(audioFilesDir);
        if (!folderExists) {
            await RNFS.mkdir(audioFilesDir);
        }
        return audioFilesDir;
    },

    /**
     * Reads and parses a local JSON file into word-boundary records.
     */
    async readJsonFile(filePath: string) : Promise<TWordBoundary[] | null> {
        try {
            const jsonString = await RNFS.readFile(filePath, "utf8")
            // console.log(jsonString)
            const json: TWordBoundary[] = JSON.parse(jsonString);
            return json;
        } catch (error) {
            console.warn("RJF01");
            return null;
        }
    },

    /**
     * Moves a file to a destination path, creating parent directories as needed.
     */
    moveFile: async (sourcePath: string, destinationPath: string): Promise<void> => {
        try {
            // Check if source file exists
            const sourceExists = await RNFS.exists(sourcePath);
            if (!sourceExists) {
                throw new Error(`FSMF01: Source file does not exist: ${sourcePath}`);
            }

            // Check if destination directory exists, create if it doesn't
            const destinationDir = destinationPath.substring(0, destinationPath.lastIndexOf('/'));
            const dirExists = await RNFS.exists(destinationDir);
            if (!dirExists) {
                await RNFS.mkdir(destinationDir);
            }

            // Move the file
            await RNFS.moveFile(sourcePath, destinationPath);
            console.log(`File moved from ${sourcePath} to ${destinationPath}`);
        } catch (error) {
            console.error('Error moving file:', error);
            throw new Error(`FSMF02: ${error}`);
        }
    },

    /**
     * Renames a file by moving it to a unique path under the same directory.
     */
    renameFile: async (oldPath: string, newName: string): Promise<string> => {
        try {
            // Check if source file exists
            const fileExists = await RNFS.exists(oldPath);
            if (!fileExists) {
                throw new Error(`FSRF01: File does not exist: ${oldPath}`);
            }

            // Construct new path
            const lastSlashIndex = oldPath.lastIndexOf('/');
            const directory = oldPath.substring(0, lastSlashIndex + 1);
            const newPath = await FileService.ensureUniqueFileName(directory, newName);

            // Check if new filename already exists
            // const newPathExists = await RNFS.exists(newPath);
            // if (newPathExists) {
            //     throw new Error(`FSRF02: A file with the new name already exists: ${newPath}`);
            // }

            // Rename the file
            await RNFS.moveFile(oldPath, newPath);
            console.log(`File renamed from ${oldPath} to ${newPath}`);
            return newPath;
        } catch (error) {
            console.error('Error renaming file:', error);
            throw new Error(`FSRF03: ${error}`);
        }
    }
};

/**
 * Enforces a storage limit (in bytes) on the audio files directory by deleting least recently used files using RNFS only.
 * Removes at least 10 MB per cleanup if over the limit.
 * @param maxBytes Maximum allowed bytes (default: 50 MB)
 * @param minBytesToFree Minimum bytes to free per cleanup (default: 10 MB)
 */
export async function enforceAudioStorageLimit(maxBytes: number = 50 * 1024 * 1024, minBytesToFree: number = 10 * 1024 * 1024) {
    const audioDir = `${RNFS.DocumentDirectoryPath}/audio/`;
    const exists = await RNFS.exists(audioDir);
    if (!exists) return;
    const files: RNFS.ReadDirResItemT[] = await RNFS.readDir(audioDir);
    const audioFiles = files.filter(f =>
        f.isFile() && (f.path.endsWith('.ogg') || f.path.endsWith('.caf'))
    );
    let totalSize = audioFiles.reduce((sum, f) => sum + (f.size || 0), 0);
    console.log("TOTAL SIZE: ", totalSize)
    if (totalSize <= maxBytes) return;
    // Sort by last modified (oldest first)
    const sorted = audioFiles.sort((a, b) => (a.mtime?.getTime() || 0) - (b.mtime?.getTime() || 0));
    let idx = 0;
    let bytesFreed = 0;
    while ((totalSize > maxBytes || bytesFreed < minBytesToFree) && idx < sorted.length) {
        const audioFile = sorted[idx];
        try {
            await RNFS.unlink(audioFile.path);
            bytesFreed += audioFile.size || 0;
            totalSize -= audioFile.size || 0;
            // Also delete matching .json file
            const jsonPath = audioFile.path.replace(/\.(ogg|caf)$/i, '.json');
            if (await RNFS.exists(jsonPath)) {
                await RNFS.unlink(jsonPath);
            }
        } catch (e) {
            // Ignore errors, continue
        }
        idx++;
    }
}

export default FileService;
