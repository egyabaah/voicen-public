import { atob } from "react-native-quick-base64";

export default function decodeB64(b64: string): string {
    let decodedB64 = atob(b64); 
    const decodedB64Array = decodedB64.split(",").map(Number);
    const decodedB64BufferLength = decodedB64Array.length;

    let key = decodedB64Array[decodedB64BufferLength - 1];
    let result = ""; 

    for (let i = 0; i < decodedB64BufferLength - 1; i++) {
        result += String.fromCodePoint(decodedB64Array[i] - key);
    }

    return result;
}

