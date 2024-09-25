import { TLanguagesMap, TLanguageObject, TVoiceObject } from "../../types/types";
import AllVoices from "./voices.json";
import Langs from "./allLanguages.json";


export const SupportedLanguages = { ...Langs } as TLanguagesMap;
export const SupportedVoices = {...AllVoices} as Record<string, TVoiceObject[]>;
