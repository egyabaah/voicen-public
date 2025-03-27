import * as Application from 'expo-application';
import { Platform } from 'react-native';

export async function getDeviceId() {
    const deviceId = Platform.OS === "ios" ? await Application.getIosIdForVendorAsync() : await Application.getAndroidId();
    return deviceId;
}