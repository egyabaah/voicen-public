import { ColorValue } from "react-native";

export type TLanguageObject = {
    // code: string; 
    language_name: string; 
    country_code: string; 
    language_local_name: string; 
}

export type TVoiceObject = {
    id: string; 
    offline: boolean; 
    premium: boolean; 
    name?: string;
    gender?: string;
    defaultLocale?: string;
}
export type TPremiumVoiceObject = TVoiceObject & {
    supportedLanguages?: string[];

}
export type TCurrentlySelectedVoiceObject = TVoiceObject & {
    /** Language name eg: English */
    language: string;
    cc: string;
    /** language */
    locale?: string;
}

export type TTTSVoiceModel = {
    id: string;
    language: string;
    latency?: number;
    name: string;
    networkConnectionRequired?: boolean;
    notInstalled?: boolean;
    quality: number;
}

export type TTSVoices = {
    [languageCode: string]: TVoiceObject[];
};


export type TPlatformSpecificVoices = {
    android: TTSVoices;
    ios: TTSVoices;
};

export type TTTSVoiceModelIOS = {
    id: string;
    language: string;
    name: string;
    quality?: number;
    latency?: number;
    networkConnectionRequired?: boolean;
    notInstalled?: boolean;
}

export type TLanguageDetails = {
    language_name: string;
    country_code: string;
    language_local_name: string;
}

export type TLanguagesMap = Record<string, TLanguageDetails>;

export type TUtteranceMarker = {
    utteranceId: number | string,
    sentenceIndex: number;
    pageIndex: number;
    sentence: string;
    audioPath?: string;
    jsonPath?: string;
}

export type TSentenceDetail = {
    sentence: string;
    pageIndex: number;
    sentenceIndex: number;
}

export type TProgressEvent = {
    utteranceId: string | number;
    start: number,
    end: number
}

export type TSentenceLocation = {
    pageIndex: number;
    sentenceIndex: number;
}

export type TFileResult = {
    path: string;
    name: string;
    size?: number;
    lastModified?: Date;
    mimeType?: string;
    sourceType?: string;
}

export type TIconTypes = "FA6" | "MaterialCommunityIcons" | "MaterialIcons";

export type TSubscriptionResult = {
    st: string;
    i_s: boolean;
}
export type TCoinsObj = {
    totalCoins: number;
}

export type TGenerateCloudTTSOptions = {
    text: string, 
    voiceModel: string, 
    language: string,
}
export type TGenerateCloudTTSPosition = {
    bookId: string, 
    marker: TUtteranceMarker,
    voiceModel: string
}
export type TGenerateCloudTTSResult = {
    detail: string
}

export type TWordBoundary = {
    word: string;
    audioOffset: number; // in ms
    duration: number;    // in 10^-7 seconds
    wordStart: number;
    wordEnd: number;
    boundaryType: "SentenceBoundary" | "WordBoundary";
}

export type TTTSError = {
    error: Error;
    errorDisplayKey: string;
}

// export type CustomPlayBackState = {
//     state: "playing" | "paused" | "buffering"
// }

// export type TLanguageVoicesObject = {

// }

// export type FinalVoiceObject = TTTSVoiceModel | TVoiceObject;

