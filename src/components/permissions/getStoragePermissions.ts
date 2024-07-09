import { PermissionsAndroid, Platform } from "react-native";

export default async function getStoragePermission() {
    if (Platform.OS === "android" && Platform.Version < 33) {
        const granted = await PermissionsAndroid.requestMultiple([
            "android.permission.WRITE_EXTERNAL_STORAGE",
            "android.permission.READ_EXTERNAL_STORAGE"
        ]);
        if (
            granted["android.permission.WRITE_EXTERNAL_STORAGE"] !== "granted" ||
            granted["android.permission.READ_EXTERNAL_STORAGE"] !== "granted"
        ) {
            // TODO: Change to return false if permission is not granted
            throw new Error("Required permission not granted");
        }
    }
};