import { ALL_VOICES_STORAGE_KEY, DEFAULT_PITCH, DEFAULT_SPEED, INITIAL_PITCH_STORAGE_KEY, INITIAL_SPEED_STORAGE_KEY, IS_STORAGE_INITIALIZED_STORAGE_KEY, IS_TTS_INITIALIZED_STORAGE_KEY, PDF_VERSION, PDF_VIEWER_VERSION_STORAGE_KEY, TTS_OFFLINE_VOICES_STORAGE_KEY, VOICES_VERSION, VOICES_VERSION_STORAGE_KEY } from "@/src/components/others/constants"
import addVoices from "@/src/components/utils/addVoices"
import { initializeAndDecryptPdf } from "@/src/components/utils/initializeAndDecryptPdf"
import storage from "@/src/data/rnmmkv/storage"
import { TTTSVoiceModel } from "@/src/types/types"
import { Platform } from "react-native"
import Tts from "react-native-tts"
import { setupTrackPlayer } from "./trackPlayerPlaybackService"
import VoiceStore from "../VoiceStore"
// import PDF_STRING from "@/src/components/pdf/viewer/pdf_source/pdf/build";

/**
 * Fetches available device voices and persists initial TTS defaults.
 */
async function createVoiceStore() {
    let voices: TTTSVoiceModel[] = [];
    try {
        // throw new Error("Test error")
        voices = await Tts.voices();
    } catch (error) {
        console.log("IPCVS00:", error)
    }
    // console.log("VOICES LENGTH: ", voices);
    // Alert.alert("LOCAL VOICES LEN: ", "" + voices.length)
    addVoices(voices || []);
    storage.set(INITIAL_SPEED_STORAGE_KEY, DEFAULT_SPEED);
    storage.set(INITIAL_PITCH_STORAGE_KEY, DEFAULT_PITCH);
    storage.set(IS_TTS_INITIALIZED_STORAGE_KEY, true);
    // console.log("Initialized TTS.......")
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
            console.log("IPSPE00: ", error)
        }
        try {
            // Initialize Tts
            const isTtsInitialized = await Tts.getInitStatus();
            // console.log("TTS loaded")
            if (isTtsInitialized && Platform.OS === "android"){
                await Tts.setDefaultEngine("com.google.android.tts");
            }
        } catch(error) {
            console.log("IPTTSE00: ", error)
        }

        // New version of voices available
        if (!storage.contains(ALL_VOICES_STORAGE_KEY) || (storage.getString(VOICES_VERSION_STORAGE_KEY) !== VOICES_VERSION)){
            storage.set(IS_TTS_INITIALIZED_STORAGE_KEY, false);
            await createVoiceStore();
            // storage.delete(TTS_OFFLINE_VOICES_STORAGE_KEY);
            // storage.delete(ALL_VOICES_STORAGE_KEY)
        }
        // if (!storage.getBoolean(IS_TTS_INITIALIZED_STORAGE_KEY) || !storage.contains(ALL_VOICES_STORAGE_KEY)) {
            
        //     // await Tts.setDucking(true)
        //     // Tts.speak("Hello world, how are you doing. Hello world, how are you doing. Hello world, how are you doing. ");
        // } 
        // Initialize VoiceStore with existing voices
        VoiceStore.getInstance().loadVoices();
    
        // Tts.getInitStatus().then(async ()=>{
        //     console.log("TTS loaded")
        //     try {
                
        //         // New version of voices available
        //         if (!storage.contains(ALL_VOICES_STORAGE_KEY) || (storage.getString(VOICES_VERSION_STORAGE_KEY) !== VOICES_VERSION)){
        //             storage.set(IS_TTS_INITIALIZED_STORAGE_KEY, false);
        //             await createVoiceStore();
        //             // storage.delete(TTS_OFFLINE_VOICES_STORAGE_KEY);
        //             // storage.delete(ALL_VOICES_STORAGE_KEY)
        //         }
        //         // if (!storage.getBoolean(IS_TTS_INITIALIZED_STORAGE_KEY) || !storage.contains(ALL_VOICES_STORAGE_KEY)) {
                    
        //         //     // await Tts.setDucking(true)
        //         //     // Tts.speak("Hello world, how are you doing. Hello world, how are you doing. Hello world, how are you doing. ");
        //         // } 
        //         // Initialize VoiceStore with existing voices
        //         VoiceStore.getInstance().loadVoices();
        //     } catch (error) {
        //         console.error(error)
        //     }
        // });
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