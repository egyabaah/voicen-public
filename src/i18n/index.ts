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

let initializationPromise: Promise<typeof i18n> | null = null;

const initI18n = async (): Promise<typeof i18n> => {
    // If already initializing, return the existing promise
    if (initializationPromise) {
        return initializationPromise;
    }

    // If already initialized, return immediately
    if (i18n.isInitialized) {
        return i18n;
    }

    initializationPromise = (async () => {
        try {
            // Get language preference safely
            let savedLanguage = "en"; // Default fallback
            
            try {
                savedLanguage = storage.getString("user_language") || "en";
            } catch (storageError) {
                console.warn("Failed to read language from storage:", storageError);
            }

            // If no saved language, try to detect from device
            if (savedLanguage === "en") {
                try {
                    const deviceLanguage = Localization.getLocales()[0]?.languageCode;
                    if (deviceLanguage && resources[deviceLanguage as keyof typeof resources]) {
                        savedLanguage = deviceLanguage;
                        
                        // Try to save the detected language
                        try {
                            storage.set("user_language", savedLanguage);
                        } catch (saveError) {
                            console.warn("Failed to save detected language:", saveError);
                        }
                    }
                } catch (detectionError) {
                    console.warn("Failed to detect device language:", detectionError);
                }
            }

            // Ensure we have a valid language
            if (!resources[savedLanguage as keyof typeof resources]) {
                savedLanguage = "en";
            }

            // Initialize i18n with react-i18next
            await i18n
                .use(initReactI18next)
                .init({
                    compatibilityJSON: "v4",
                    resources,
                    lng: savedLanguage,
                    fallbackLng: "en",
                    interpolation: {
                        escapeValue: false,
                    },
                    react: {
                        useSuspense: false, // Important for React Native
                    },
                });

            console.log("i18n initialized successfully with language:", savedLanguage);
            return i18n;
        } catch (error) {
            console.error("Failed to initialize i18n:", error);
            
            // Final fallback initialization with English
            if (!i18n.isInitialized) {
                try {
                    await i18n
                        .use(initReactI18next)
                        .init({
                            compatibilityJSON: "v4",
                            resources,
                            lng: "en",
                            fallbackLng: "en",
                            interpolation: {
                                escapeValue: false,
                            },
                            react: {
                                useSuspense: false,
                            },
                        });
                    console.log("i18n initialized with fallback English");
                } catch (fallbackError) {
                    console.error("Failed to initialize i18n even with fallback:", fallbackError);
                }
            }
            
            return i18n;
        }
    })();

    return initializationPromise;
};

// Initialize immediately and handle any errors
initI18n().catch((error) => {
    console.error("Critical i18n initialization error:", error);
});

export { initI18n };
export default i18n;

