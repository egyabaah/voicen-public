import { MimeTypes, SupportedMimeTypes } from '@/src/types/mimeTypes';
import { TFileResult } from '@/src/types/types';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as RNFS from '@dr.pogodin/react-native-fs';






const supportedMimeTypes = Object.values(SupportedMimeTypes) as string[];

const FileService = {
    pickAndMoveDocument: async (): Promise<TFileResult | null> => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: supportedMimeTypes, 
                copyToCacheDirectory: false,
                multiple: false,
            });
            // TODO: Check if mimeType is in acceptable list 

            if (result.canceled || !result.assets?.length) {
                console.log('User canceled or no file selected');
                return null;
            }

            const { uri, name, mimeType, lastModified } = result.assets[0];
            
            if (!mimeType || !supportedMimeTypes.includes(mimeType)) {
                throw new Error(`FSPM02: Unsupported file type: ${mimeType}`);
            }
            const filesDir = await FileService.ensureFilesDirectoryExists();
            const destinationUri = `${filesDir}${name}`;
            
            await RNFS.copyFile(uri, destinationUri);
            const fileInfo = await RNFS.stat(destinationUri);
            const { size, mtime } = fileInfo;

            // console.log(`File copied to: ${destinationUri}`);

            return { path: destinationUri, name, size, mimeType, lastModified: mtime };
        } catch (error) {
            console.error('Error moving file:', error);
            throw new Error(`FSPMD01: ${error}`);
        }
    },

    deleteDocument: async (fileUri: string): Promise<void> => {
        try {
            await RNFS.unlink(fileUri);
            console.log(`File deleted: ${fileUri}`);
        } catch (error) {
            console.error('Error deleting file:', error);
            throw new Error(`FSDD01: ${error}`);
        }
    },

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
    ensureUniqueFileName: async (filesDir: string, fileName: string): Promise<string> => {
        let uniqueFileName = fileName;
        let fileExists = await RNFS.exists(`${filesDir}${uniqueFileName}`);
        let counter = 1;
    
        // Loop to find a unique file name
        while (fileExists) {
            const fileExtension = uniqueFileName.substring(uniqueFileName.lastIndexOf('.'));
            const baseName = uniqueFileName.substring(0, uniqueFileName.lastIndexOf('.'));
            uniqueFileName = `${baseName}(${counter})${fileExtension}`;
            fileExists = await RNFS.exists(`${filesDir}${uniqueFileName}`);
            counter++;
        }
    
        return uniqueFileName;
    },
    ensureFilesDirectoryExists: async (): Promise<string> => {
        const filesDir = `${RNFS.DocumentDirectoryPath}/files/`;
        const folderExists = await RNFS.exists(filesDir);
        if (!folderExists) {
            await RNFS.mkdir(filesDir);
        }
        return filesDir;
    }
};

export default FileService;
