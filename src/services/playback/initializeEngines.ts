import { ALL_VOICES_STORAGE_KEY, DEFAULT_PITCH, DEFAULT_SPEED, INITIAL_PITCH_STORAGE_KEY, INITIAL_SPEED_STORAGE_KEY, IS_TTS_INITIALIZED_STORAGE_KEY, PDF_VERSION, PDF_VIEWER_VERSION_STORAGE_KEY, TTS_OFFLINE_VOICES_STORAGE_KEY, VOICES_VERSION, VOICES_VERSION_STORAGE_KEY } from "@/src/components/others/constants"
import addVoices from "@/src/components/utils/addVoices"
import { initializeAndDecryptPdf } from "@/src/components/utils/initializeAndDecryptPdf"
import storage from "@/src/data/rnmmkv/storage"
import { TTTSVoiceModel } from "@/src/types/types"
import { Platform } from "react-native"
import Tts from "react-native-tts"
import { setupTrackPlayer } from "./trackPlayerPlaybackService"
import VoiceStore from "../VoiceStore"
// import PDF_STRING from "@/src/components/pdf/viewer/pdf_source/pdf/build";

export async function initializePlayers() {
    if (storage.getString(PDF_VIEWER_VERSION_STORAGE_KEY) !== PDF_VERSION){
        await initializeAndDecryptPdf();
        storage.set(PDF_VIEWER_VERSION_STORAGE_KEY, PDF_VERSION);
    }

    // Initialize track player
    await setupTrackPlayer();

    Tts.getInitStatus().then(async ()=>{
        if (Platform.OS === "android"){
            await Tts.setDefaultEngine("com.google.android.tts");
        }
        // New version of voices available
        if (!storage.contains(ALL_VOICES_STORAGE_KEY) || storage.getString(VOICES_VERSION_STORAGE_KEY) !== VOICES_VERSION){
            storage.set(IS_TTS_INITIALIZED_STORAGE_KEY, false);
            // storage.delete(TTS_OFFLINE_VOICES_STORAGE_KEY);
            // storage.delete(ALL_VOICES_STORAGE_KEY)
        }
        if (!storage.getBoolean(IS_TTS_INITIALIZED_STORAGE_KEY) || !storage.contains(ALL_VOICES_STORAGE_KEY)) {
            const voices = await Tts.voices();
            addVoices(voices);
            storage.set(INITIAL_SPEED_STORAGE_KEY, DEFAULT_SPEED);
            storage.set(INITIAL_PITCH_STORAGE_KEY, DEFAULT_PITCH);
            storage.set(IS_TTS_INITIALIZED_STORAGE_KEY, true);
            // console.log("Initialized TTS.......")
            // await Tts.setDucking(true)
            // Tts.speak("Hello world, how are you doing. Hello world, how are you doing. Hello world, how are you doing. ");
        } 
        // Initialize VoiceStore with existing voices
        VoiceStore.getInstance().loadVoices();
    });
}

export default async function initializePlayersAsync(){
    await initializePlayers();
}