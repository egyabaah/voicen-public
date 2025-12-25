import React from "react";
import { TLanguageObject, TTTSVoiceModel, TVoiceObject } from "../../types/types";
import { SupportedLanguages, SupportedVoices } from "../others/languages";
import storage from "@/src/data/rnmmkv/storage";
import { ALL_VOICES_STORAGE_KEY, TTS_OFFLINE_VOICES_STORAGE_KEY, VOICES_VERSION, VOICES_VERSION_STORAGE_KEY } from "../others/constants";
import { premiumVoices } from "../others/premiumVoices";

const languageMap: Record<string, string> = {"ar-001": "ar-SA", "ar-SA": "ar-SA", "ar": "ar-SA", "bg-BG": "bg-BG", "ca-ES": "ca-ES", "cs-CZ": "cs-CZ", "da-DK": "da-DK", "de-DE": "de-DE", "el-GR": "el-GR", "en-AU": "en-AU", "en-GB": "en-GB", "en-IE": "en-IE", "en-IN": "en-IN", "en-US": "en-US", "en-ZA": "en-ZA", "es-ES": "es-ES", "es-MX": "es-MX", "fi-FI": "fi-FI", "fr-CA": "fr-CA", "fr-FR": "fr-FR", "he-IL": "he-IL", "hi-IN": "hi-IN", "hr-HR": "hr-HR", "hu-HU": "hu-HU", "id-ID": "id-ID", "it-IT": "it-IT", "ja-JP": "ja-JP", "ko-KR": "ko-KR", "ms-MY": "ms-MY", "nb-NO": "nb-NO", "nl-BE": "nl-BE", "nl-NL": "nl-NL", "pl-PL": "pl-PL", "pt-BR": "pt-BR", "pt-PT": "pt-PT", "ro-RO": "ro-RO", "ru-RU": "ru-RU", "sk-SK": "sk-SK", "sv-SE": "sv-SE", "th-TH": "th-TH", "tr-TR": "tr-TR", "uk-UA": "uk-UA", "vi-VN": "vi-VN", "zh-CN": "zh-CN", "zh-HK": "zh-HK", "zh-TW": "zh-TW", "no-NO": "nb-NO"}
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
    // console.log("Adding voices...")
    const finalVoices : Record<string, TVoiceObject[]> = {};
    // Handle premium voices
    for (const voiceName in premiumVoices) {
        const voice = premiumVoices[voiceName];
        // Add the voice to each supported language
        // Simplified voiceInfo without supported languages array
        // const compactVoice: TVoiceObject = {...voice, supportedLanguages: undefined} 
        const { supportedLanguages, ...compactVoice } = voice;
        // console.log(compactVoice)
        if (voice.supportedLanguages) {
            for (const lang of voice.supportedLanguages) {
                if (!finalVoices[lang]) {
                    finalVoices[lang] = [];
                }
                if (voice.defaultLocale && voice.defaultLocale === lang) {
                    finalVoices[lang].unshift(compactVoice);
                    continue;
                } else {
                    finalVoices[lang].push(compactVoice);
                }
            }
        }
    }
    for (let voice of deviceVoices) {
        try {
            // console.log("Processing voice: ", voice.id, voice.language, voice.name);
            const langCode = languageMap[voice.language];
            // console.log(SupportedLanguages)
            const languageVoiceList = SupportedVoices[langCode]
            if (languageVoiceList) {
                const voiceDetails = languageVoiceList.filter(item => item.id === voice.id)[0];
                if(!voiceDetails){
                    // console.log(voice)
                    continue;
                }
                if (!finalVoices[langCode]) {
                    finalVoices[langCode] = [];
                }
                finalVoices[langCode].push(voiceDetails)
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
        // console.log(`${language}: `, sortedFinalVoices[language])
    })
    // console.log(notInstalledVoices)

    // console.log(sortedFinalVoices.length);

    // TODO: Add result to mmkv after deleting old key
    // storage.delete(TTS_OFFLINE_VOICES_STORAGE_KEY);
    // storage.set(TTS_OFFLINE_VOICES_STORAGE_KEY, JSON.stringify(sortedFinalVoices))
    // storage.delete(ALL_VOICES_STORAGE_KEY);
    // storage.delete(VOICES_VERSION_STORAGE_KEY)
    storage.set(ALL_VOICES_STORAGE_KEY, JSON.stringify(sortedFinalVoices))
    storage.set(VOICES_VERSION_STORAGE_KEY, VOICES_VERSION)
}