import storage from "@/src/data/rnmmkv/storage";
import { ALL_VOICES_STORAGE_KEY } from "../components/others/constants";
import { TVoiceObject } from "../types/types";
// import { Alert } from "react-native";

class VoiceStore {
    private static instance: VoiceStore;
    private sortedFinalVoices: Record<string, TVoiceObject[]> | null = null;

    private constructor() {}

    public static getInstance(): VoiceStore {
        if (!VoiceStore.instance) {
            VoiceStore.instance = new VoiceStore();
        }
        return VoiceStore.instance;
    }

    public loadVoices(): Record<string, TVoiceObject[]> {
        // console.log("LOADING VOICES......");
        if (!this.sortedFinalVoices) {
            const storedVoices = storage.getString(ALL_VOICES_STORAGE_KEY);
            // console.log(storedVoices);
            this.sortedFinalVoices = storedVoices ? JSON.parse(storedVoices) as Record<string, TVoiceObject[]>  : {};
        }
        // console.log(Object.keys(this.sortedFinalVoices).length);
        // Alert.alert("FULL VOICES LEN: ", "" + Object.keys(this.sortedFinalVoices).length)

        return this.sortedFinalVoices || {};
    }

    public updateVoices(voices: Record<string, TVoiceObject[]>): void {
        this.sortedFinalVoices = voices;
        storage.set(ALL_VOICES_STORAGE_KEY, JSON.stringify(voices));
    }
}

export default VoiceStore; 