import { TLanguagesMap, TLanguageObject, TVoiceObject } from "../../types/types";
import AllVoices from "./voices.json";
import Langs from "./allLanguages.json";
import TTSVoices from "./voices";


export const SupportedLanguages = { ...Langs } as TLanguagesMap;
// export const SupportedVoices = {...AllVoices} as Record<string, TVoiceObject[]>;
export const SupportedVoices = TTSVoices;
