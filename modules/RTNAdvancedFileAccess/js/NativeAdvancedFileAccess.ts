import type { TurboModule } from "react-native/Libraries/TurboModule/RCTExport";
import { TurboModuleRegistry } from "react-native";

export type TGetFileResponse = {
  id: string | null,
  mimetype: string | null,
  dateadded: string | null,
  datemodified: string | null,
  displayname: string | null,
  uri: string | null,
  title: string | null,
  size: string | null
}

export type TFile = {
  name: string,
  mimeType: string,
  lastModified: string,
  url: string | null,
  size: string | null,
  absolutePath: string | null
}

export type TDirectoryNode = {
  directoryName: string | null,
  directoryPath: string | null,
  subdirectories: Map<string, TDirectoryNode>,
  files: TFile[]
}


export interface Spec extends TurboModule {
  getDeviceModel(): Promise<string>;
  getFilesFromMediaStore(mimeType: string): Promise<TGetFileResponse[]>;
  // getDirectoryAndFiles(lastModified: string): Promise<Map<string, TDirectoryNode>>;
  getDirectoryAndFiles(lastModified: string): Promise<string[]>;
  checkAndGrantStoragePermission(): Promise<boolean>;
  checkStoragePermission(): boolean;
  getStorageVersion(): Promise<string[]>
}

// let a : TGetFileResponse[] = [];

export default TurboModuleRegistry.get<Spec>("RTNAdvancedFileAccess");
