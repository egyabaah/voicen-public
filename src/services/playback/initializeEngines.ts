import { ALL_VOICES_STORAGE_KEY, DEFAULT_PITCH, DEFAULT_SPEED, INITIAL_PITCH_STORAGE_KEY, INITIAL_SPEED_STORAGE_KEY, IS_STORAGE_INITIALIZED_STORAGE_KEY, IS_TTS_INITIALIZED_STORAGE_KEY, PDF_VERSION, PDF_VIEWER_VERSION_STORAGE_KEY, TTS_OFFLINE_VOICES_STORAGE_KEY, VOICES_VERSION, VOICES_VERSION_STORAGE_KEY } from "@/src/components/others/constants"
import addVoices from "@/src/components/utils/addVoices"
import { initializeAndDecryptPdf } from "@/src/components/utils/initializeAndDecryptPdf"
import storage from "@/src/data/rnmmkv/storage"
import { TTTSVoiceModel } from "@/src/types/types"
import { Platform } from "react-native"
import Tts from "react-native-tts"
import { setupTrackPlayer } from "./trackPlayerPlaybackService"
import VoiceStore from "../VoiceStore"

/**
 * Fetches available device voices and persists initial TTS defaults.
 */
async function createVoiceStore() {
    let voices: TTTSVoiceModel[] = [];
    try {
        voices = await Tts.voices();
    } catch (error) {
        console.error("IPCVS00:", error)
    }
    addVoices(voices || []);
    storage.set(INITIAL_SPEED_STORAGE_KEY, DEFAULT_SPEED);
    storage.set(INITIAL_PITCH_STORAGE_KEY, DEFAULT_PITCH);
    storage.set(IS_TTS_INITIALIZED_STORAGE_KEY, true);
}

/**
 * Initializes playback-related engines and refreshes persisted voice/pdf bootstrap data.
 */
export async function initializePlayers() {
    try {

        if (storage.getString(PDF_VIEWER_VERSION_STORAGE_KEY) !== PDF_VERSION){
            storage.delete(IS_STORAGE_INITIALIZED_STORAGE_KEY);
            await initializeAndDecryptPdf();
            storage.set(PDF_VIEWER_VERSION_STORAGE_KEY, PDF_VERSION);
        }

        try {
            // Initialize track player
            await setupTrackPlayer();

        } catch (error) {
            console.error("IPSPE00: ", error)
        }
        try {
            // Initialize Tts
            const isTtsInitialized = await Tts.getInitStatus();
            if (isTtsInitialized && Platform.OS === "android"){
                await Tts.setDefaultEngine("com.google.android.tts");
            }
        } catch(error) {
            console.error("IPTTSE00: ", error)
        }

        // New version of voices available
        if (!storage.contains(ALL_VOICES_STORAGE_KEY) || (storage.getString(VOICES_VERSION_STORAGE_KEY) !== VOICES_VERSION)){
            storage.set(IS_TTS_INITIALIZED_STORAGE_KEY, false);
            await createVoiceStore();
        }
        // if (!storage.getBoolean(IS_TTS_INITIALIZED_STORAGE_KEY) || !storage.contains(ALL_VOICES_STORAGE_KEY)) {
            
        // Initialize VoiceStore with existing voices
        VoiceStore.getInstance().loadVoices();
    
        // Tts.getInitStatus().then(async ()=>{
        //     try {
                
    } catch (error) {
        console.error("IPPE00: ", error)
    }
}

/**
 * Async wrapper for player initialization used by startup flows.
 */
export default async function initializePlayersAsync(){
    await initializePlayers();
}