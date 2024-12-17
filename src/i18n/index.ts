

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import { ar, de, en, es, fr, hi, id, it, ja, ko, pl, pt, th, tr, vi, cn } from "./translations";
import storage from "../data/rnmmkv/storage";

export const resources = {
    "ar": { translation: ar },
    "de": { translation: de },
    "en": { translation: en },
    "es": { translation: es },
    "fr": { translation: fr },
    "hi": { translation: hi },
    "id": { translation: id },
    "it": { translation: it },
    "ja": { translation: ja },
    "ko": { translation: ko },
    "pl": { translation: pl },
    "pt": { translation: pt },
    "th": { translation: th },
    "tr": { translation: tr },
    "vi": { translation: vi },
    "cn": { translation: cn },
};

const initI18n = async () => {
    let savedLanguage = storage.getString("user_language");

    if (!savedLanguage) {
        savedLanguage = Localization.getLocales()[0].languageCode || "en";
        storage.set("user_language", savedLanguage);
    }

    i18n.use(initReactI18next).init({
        compatibilityJSON: "v4",
        resources,
        lng: savedLanguage,
        fallbackLng: "en",
        interpolation: {
            escapeValue: false,
        },
    });
};

initI18n();

export default i18n;


