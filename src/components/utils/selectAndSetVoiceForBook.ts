import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import BookService from "@/src/data/wmdb/services/BookService";
import VoicePreferenceService from "@/src/data/wmdb/services/VoicePreferenceService";
import { SELECTED_VOICE_STORAGE_KEY, DEFAULT_VOICE_LANGUAGE_CODE, DEFAULT_VOICE_LOCAL } from "../others/constants";
import { langToLoc } from "../others/langToLoc";
import { SupportedLanguages } from "../others/languages";
import VoicePreference from "@/src/data/wmdb/models/VoicePreference";
import { TVoiceObject } from "@/src/types/types";
import { PlaybackService } from "@/src/services/playback/PlaybackService";
import storage from "@/src/data/rnmmkv/storage";
import VoiceStore from "@/src/services/VoiceStore";

/**
 * Shared utility to select and set the preferred voice for a book, handling premium/paywall and fallback.
 */
export async function selectAndSetVoiceForBook({
    bookId,
    isStandard,
    presentPaywall,
    playbackServiceRef
}: {
    bookId: string,
    isStandard: boolean,
    presentPaywall: () => Promise<void>,
    playbackServiceRef: React.RefObject<PlaybackService>
}) {
    const sortedFinalVoices = VoiceStore.getInstance().loadVoices();
    const book = await BookService.getBookById(bookId);
    let lang = book?.[BookFields.LANGUAGE] || DEFAULT_VOICE_LANGUAGE_CODE;
    let langLocCode = langToLoc[lang]?.loc;
    if (!langLocCode || !(langLocCode in sortedFinalVoices)) {
        lang = DEFAULT_VOICE_LANGUAGE_CODE;
        langLocCode = langToLoc[lang]?.loc || DEFAULT_VOICE_LOCAL;
    }
    let title = SupportedLanguages[langLocCode]?.language_name;
    if (!title) {
        lang = DEFAULT_VOICE_LANGUAGE_CODE;
        langLocCode = DEFAULT_VOICE_LOCAL;
        title = SupportedLanguages[langLocCode]?.language_name || "English";
    }
    const voiceId = langToLoc[lang]?.rawId;
    let voicePreference: VoicePreference | null = null;
    try {
        voicePreference = await VoicePreferenceService.getVoicePreferenceById(voiceId);
    } catch (error) {}
    let cc = SupportedLanguages[langLocCode]?.country_code || "US";
    let voiceWasSet = false;
    if (voicePreference?.locale) {
        langLocCode = voicePreference.locale;
        cc = SupportedLanguages[langLocCode]?.country_code || cc;
        const preferredVoice = sortedFinalVoices[langLocCode]?.find(v => v.id === voicePreference.voice);
        if (preferredVoice) {
            if (isStandard && preferredVoice.premium) {
                await presentPaywall();
            }
            storage.set(SELECTED_VOICE_STORAGE_KEY, JSON.stringify({ 
                ...preferredVoice, language: title, cc, locale: langLocCode 
            }));
            await playbackServiceRef.current.setVoice(preferredVoice.id);
            if (!isStandard || !preferredVoice.premium) {
                voiceWasSet = true;
            }
        }
    }
    // Only run fallback if preferred voice was not set
    if (!voiceWasSet) {
        let fallbackVoice = sortedFinalVoices[langLocCode]?.[0];
        if (isStandard) {
            fallbackVoice = sortedFinalVoices[langLocCode]?.at(-1)!;
        }
        if (fallbackVoice) {
            storage.set(SELECTED_VOICE_STORAGE_KEY, JSON.stringify({ 
                ...fallbackVoice, language: title, cc 
            }));
            await VoicePreferenceService.createVoicePreference({language: title, locale: langLocCode, voice: fallbackVoice.id});
            await playbackServiceRef.current.setVoice(fallbackVoice.id);
        } else {
            console.warn(`No voice found for language: ${lang}`);
        }
    }
} 