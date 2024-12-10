import Tts from "react-native-tts"
import { setupTrackPlayer } from "./trackPlayerPlaybackService"
import { Platform } from "react-native"
import { TTTSVoiceModel } from "@/src/types/types"
import addVoices from "@/src/components/utils/addVoices"

export async function initializePlayers() {
    setupTrackPlayer().then(()=>{console.log("INITiALiIZED PLAYER......")})
    Tts.getInitStatus().then(async ()=>{
        if (Platform.OS === "android"){
            await Tts.setDefaultEngine("com.google.android.tts");
        }
        Tts.voices().then((voices: TTTSVoiceModel[])=>{
            addVoices(voices);
        });
        console.log("Initialized TTS.......")
        // await Tts.setDucking(true)
        // Tts.speak("Hello world, how are you doing. Hello world, how are you doing. Hello world, how are you doing. ");
    })
}

export default async function initializePlayersAsync(){
    await initializePlayers();
}