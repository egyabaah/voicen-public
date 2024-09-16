import { LanguagesMap, TLanguageObject, TVoiceObject } from "../../types/types";
import AllVoices from "./voices.json";
import Langs from "./allLanguages.json";


export const SupportedLanguages = { ...Langs } as LanguagesMap;
export const SupportedVoices = {...AllVoices} as Record<string, TVoiceObject[]>;
