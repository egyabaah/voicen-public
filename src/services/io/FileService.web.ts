import { MimeTypes, SupportedMimeTypes } from '@/src/types/mimeTypes';
import { TFileResult } from '@/src/types/types';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';

/**
 * Ensures the web documents storage directory exists and returns its path.
 */
const ensureFilesDirectoryExists = async () => {
    const filesDir = `${FileSystem.documentDirectory}files/`;
    const folderExists = await FileSystem.getInfoAsync(filesDir);
    if (!folderExists.exists) {
        await FileSystem.makeDirectoryAsync(filesDir, { intermediates: true });
    }
    return filesDir;
};

const supportedMimeTypes = Object.values(SupportedMimeTypes) as string[];

const FileService = {
    /**
     * Picks a document and moves it to the app-managed files directory.
     */
    pickAndMoveDocument: async (): Promise<TFileResult | null> => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: supportedMimeTypes, 
                copyToCacheDirectory: true,
                multiple: false,
            });
            // TODO: Check if mimeType is in acceptable list 

            if (result.canceled || !result.assets?.length) {
                console.log('User canceled or no file selected');
                return null;
            }

            const { uri, name, mimeType, lastModified, size } = result.assets[0];
            if (!mimeType || !supportedMimeTypes.includes(mimeType)) {
                throw new Error(`FSPM02: Unsupported file type: ${mimeType}`);
            }
            // Check mimeType
            const filesDir = await ensureFilesDirectoryExists();
            const destinationUri = `${filesDir}${name}`;

            await FileSystem.moveAsync({ from: uri, to: destinationUri });
            console.log(`File moved to: ${destinationUri}`);

            return { 
                path: destinationUri, 
                name: name, 
                size, 
                lastModified: new Date(lastModified!), 
                mimeType: mimeType 
            };
        } catch (error) {
            console.error('Error moving file:', error);
            throw new Error(`FSPMD01: ${error}`);
        }
    },

    /**
     * Deletes a document from local app storage.
     */
    deleteDocument: async (fileUri: string): Promise<void> => {
        try {
            await FileSystem.deleteAsync(fileUri);
            console.log(`File deleted: ${fileUri}`);
        } catch (error) {
            console.error('Error deleting file:', error);
            throw new Error(`FSDD01: ${error}`);
        }
    },

    /**
     * Persists user text input as a `.txt` file and returns file metadata.
     */
    saveTextInputAsFile: async (content: string, fileName: string): Promise<TFileResult> => {
        try {
            const filesDir = await ensureFilesDirectoryExists();
            const destinationUri = `${filesDir}${fileName}.txt`;

            await FileSystem.writeAsStringAsync(destinationUri, content);

            const fileInfo = await FileSystem.getInfoAsync(destinationUri, { size: true });
            if (!fileInfo.exists) {
                throw new Error('FSSTIAF01: File not found');
            }

            return { 
                path: destinationUri, 
                name: `${fileName}.txt`, 
                size: fileInfo.size, 
                lastModified: new Date(fileInfo.modificationTime), 
                mimeType: MimeTypes.TXT
            };
        } catch (error) {
            console.error('Error saving text file:', error);
            throw new Error(`FSSTIAF02: ${error}`);
        }
    },
};

export default FileService;
