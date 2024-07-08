import NativeAdvancedFileAccess from "./NativeAdvancedFileAccess";
import {TGetFileResponse} from "./NativeAdvancedFileAccess";


type TRNAdvancedFileAccess={
    getDeviceModel: () => Promise<string> | undefined,
    getFiles: (mimeType?: string) => Promise<TGetFileResponse[]> | [],
    // getDirectoryAndFiles: (lastModified?: string) => Promise<Map<string, TDirectoryNode>> | Map<string, TDirectoryNode>,
    getDirectoryAndFiles: (lastModified?: string) => Promise<string[]> | string[],
    checkAndGrantStoragePermission: () => Promise<boolean> | undefined,
    checkStoragePermission: () => boolean,
    getStorageVersion: () => string[] | Promise<string[]>
}

const RNAdvancedFileAccess : TRNAdvancedFileAccess = {
    getDeviceModel: ()=>{return NativeAdvancedFileAccess?.getDeviceModel()},
    getFiles: (mimeType: string = "")=>{return NativeAdvancedFileAccess?.getFilesFromMediaStore(mimeType) ?? []},
    // getDirectoryAndFiles: (lastModified: string = "" )=>{return NativeAdvancedFileAccess?.getDirectoryAndFiles(lastModified) ?? new Map<string, TDirectoryNode>()},
    getDirectoryAndFiles: (lastModified: string = "" )=>{return NativeAdvancedFileAccess?.getDirectoryAndFiles(lastModified) ?? []},
    checkAndGrantStoragePermission: ()=>{return NativeAdvancedFileAccess?.checkAndGrantStoragePermission()},
    checkStoragePermission: ()=>{return NativeAdvancedFileAccess?.checkStoragePermission() ?? false},
    getStorageVersion: ()=>{let result = NativeAdvancedFileAccess?.getStorageVersion(); return result ?? ["", ""]}
}


// checkAndGrantStoragePermission: ()=>{retueNativeAdvancedFileAccess?.checkAndGrantStoragePermission},


export default RNAdvancedFileAccess;