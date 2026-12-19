import { TPremiumVoiceObject } from "@/src/types/types";

const DEFAULT_SUPPORTED_LANGUAGES = ['af-ZA', 'sq-AL', 'am-ET', 'ar-EG', 'ar-SA', 'hy-AM', 'az-AZ', 'eu-ES', 'bn-IN', 'bs-BA', 'bg-BG', 'my-MM', 'ca-ES', 'zh-HK', 'zh-CN', 'zh-TW', 'hr-HR', 'cs-CZ', 'da-DK', 'nl-BE', 'nl-NL', 'en-AU', 'en-CA', 'en-HK', 'en-IN', 'en-IE', 'en-GB', 'en-US', 'et-EE', 'fil-PH', 'fi-FI', 'fr-BE', 'fr-CA', 'fr-FR', 'fr-CH', 'gl-ES', 'ka-GE', 'de-AT', 'de-DE', 'de-CH', 'el-GR', 'he-IL', 'hi-IN', 'hu-HU', 'is-IS', 'id-ID', 'ga-IE', 'it-IT', 'ja-JP', 'jv-ID', 'kn-IN', 'kk-KZ', 'km-KH', 'ko-KR', 'lo-LA', 'lv-LV', 'lt-LT', 'mk-MK', 'ms-MY', 'ml-IN', 'mt-MT', 'mn-MN', 'ne-NP', 'nb-NO', 'ps-AF', 'fa-IR', 'pl-PL', 'pt-BR', 'pt-PT', 'ro-RO', 'ru-RU', 'sr-RS', 'si-LK', 'sk-SK', 'sl-SI', 'so-SO', 'es-MX', 'es-ES', 'su-ID', 'sw-KE', 'sv-SE', 'ta-IN', 'te-IN', 'th-TH', 'tr-TR', 'uk-UA', 'ur-PK', 'uz-UZ', 'vi-VN', 'cy-GB', 'zu-ZA']

export const premiumVoices: Record<string, TPremiumVoiceObject> = {
    "Ethan": {
        "id": "0", 
        "defaultLocale": "en-US", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Male",
        name: "Ethan"
    },
    "Emily": {
        "id": "1", 
        "defaultLocale": "en-US", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Female",
        "name": "Emily"
    },
    "James": {
        "id": "2", 
        "defaultLocale": "en-US", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Male",
        "name": "James"
    },
    "Madison": {
        "id": "3", 
        "defaultLocale": "en-US", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Female",
        "name": "Madison"
    },
    "William": {
        "id": "4", 
        "defaultLocale": "en-US", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Male",
        "name": "William"
    },
    "Jessica": {
        "id": "5", 
        "defaultLocale": "en-US", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Female",
        "name": "Jessica"
    },
    "Michael": {
        "id": "6", 
        "defaultLocale": "en-US", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Male",
        "name": "Michael"
    },
    "George": {
        "id": "7", 
        "defaultLocale": "en-GB", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Male",
        "name": "George"
    },
    "Amelia": {
        "id": "8", 
        "defaultLocale": "en-GB", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Female",
        "name": "Amelia"
    },
    "Mathieu": {
        "id": "9", 
        "defaultLocale": "fr-FR", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Male",
        "name": "Mathieu"
    },
    "Chloé": {
        "id": "10", 
        "defaultLocale": "fr-FR", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Female",
        "name": "Chloé"
    },
    "Lina": {
        "id": "11", 
        "defaultLocale": "de-DE", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Female",
        "name": "Lina"
    },
    "Maximilian": {
        "id": "12", 
        "defaultLocale": "de-DE", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": DEFAULT_SUPPORTED_LANGUAGES,
        "gender": "Male",
        "name": "Maximilian"
    },
    "Antoine": {
        "id": "13", 
        "defaultLocale": "fr-CA", 
        "offline": false, 
        "premium": true,
        "supportedLanguages": ['fr-CA'],
        "gender": "Male",
        "name": "Antoine"
    },
}