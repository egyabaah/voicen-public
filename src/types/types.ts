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
    utteranceId : number | string,
    sentenceIndex: number;
    pageIndex: number;
}

export type TSentenceDetail = {
    sentence: string;
    pageIndex: number;
    sentenceIndex: number;
}

export type TProgressEvent = {
    utteranceId: string | number;
    location: number,
    length: number
}

// export type CustomPlayBackState = {
//     state: "playing" | "paused" | "buffering"
// }

// export type TLanguageVoicesObject = {

// }

// export type FinalVoiceObject = TTTSVoiceModel | TVoiceObject;

