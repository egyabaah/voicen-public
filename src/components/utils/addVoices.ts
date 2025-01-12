import React from "react";
import { TLanguageObject, TTTSVoiceModel, TVoiceObject } from "../../types/types";
import { SupportedLanguages, SupportedVoices } from "../others/languages";
import storage from "@/src/data/rnmmkv/storage";
import { TTS_OFFLINE_VOICES_STORAGE_KEY } from "../others/constants";

// Check using Array.some method
function checkIdInLanguageArray(language: string, idToCheck: string, languageVoices: TVoiceObject[]): TVoiceObject | null {
    if (!languageVoices) return null; // If the language doesn't exist
    const result = languageVoices.filter(item => item.id === idToCheck)[0]
    return result;
}

function sortLanguages(languages: string[]) : string[] {
    const priorityLanguages = ["English", "French", "German", "Spanish", "Dutch", "Hindi", "Chinese"];
    if (!languages){
        return []
    }

    return languages.sort((a, b) => {
        const aPriority = priorityLanguages.includes(SupportedLanguages[a].language_name);
        const bPriority = priorityLanguages.includes(SupportedLanguages[b].language_name);

        if (aPriority && bPriority) {
            // Both languages are in priority, sort by language name
            return SupportedLanguages[a].language_name.localeCompare(SupportedLanguages[b].language_name);
        } else if (aPriority) {
            // a is in priority, b is not
            return -1;
        } else if (bPriority) {
            // b is in priority, a is not
            return 1;
        } else {
            // Neither are in priority, sort alphabetically by language
            return SupportedLanguages[a].language_name.localeCompare(SupportedLanguages[b].language_name);
        }
    });
}
export const sortedFinalVoices : Record<string, TVoiceObject[]> = {};

export const notInstalledVoices : string[] = [];
export default function addVoices(deviceVoices: TTTSVoiceModel[]) {
    const finalVoices : Record<string, TVoiceObject[]> = {}
    for (let voice of deviceVoices) {
        try {
            // console.log(SupportedLanguages)
            const languageVoiceList = SupportedVoices[voice.language]
            if (languageVoiceList) {
                const voiceDetails = languageVoiceList.filter(item => item.id === voice.id)[0];
                if(!voiceDetails){
                    // console.log(voice)
                    continue;
                }
                if (!finalVoices[voice.language]) {
                    finalVoices[voice.language] = [];
                }
                finalVoices[voice.language].push(voiceDetails)
                if (voice.notInstalled === true) {
                    notInstalledVoices.push(voice.id)
                }

            }
        } catch (error) {
            console.log("ERROR: ", error)
        }
    }

    const sortedKeys = sortLanguages(Object.keys(finalVoices))
    sortedKeys.forEach((language)=>{
        sortedFinalVoices[language] = finalVoices[language]
    })
    console.log(notInstalledVoices)

    // TODO: Add result to mmkv after deleting old key
    storage.delete(TTS_OFFLINE_VOICES_STORAGE_KEY);
    storage.set(TTS_OFFLINE_VOICES_STORAGE_KEY, JSON.stringify(sortedFinalVoices))
}