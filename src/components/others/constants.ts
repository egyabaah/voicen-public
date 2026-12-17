import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { NotesColors } from "../ui/colors";
import { AddTrack } from "react-native-track-player";
import { Platform } from "react-native";

export const DEFAULT_NOTE_BACKGROUND_COLOR = NotesColors.yellow;

export const DEFAULT_PITCH = 1.0; // Will be 1.0 due to offset of +0.5
export const DEFAULT_SPEED = 1.0;
export const MAX_SPEED = 5.0;
export const MAX_PITCH = 1.5;
export const MIN_SPEED = 0.1;
export const MIN_PITCH = 0.5;
export const DEFAULT_WPM = 180; // Word per minute
export const DEFAULT_WPS = 3; // Word per second
export const IS_IOS = Platform.OS === "ios";

export const silentTrack: AddTrack = {
    url: require("../../assets/audio/raw.mp3"), // Load media from the network
    title: 'Voicen AI',
    artist: 'Voicen AI App',
    album: 'Voicen AI App',
    // genre: 'Progressive House, Electro House',
    // date: '2014-05-20T07:00:00+00:00', // RFC 3339
    // artwork: 'http://example.com/cover.png', // Load artwork from the network
    artwork: require("../../assets/images/icon.png"), // Load artwork from the network
    // duration: 40002, // Duration in seconds,
    
}

export const PERIOD_AUDIO_URL = Platform.OS === 'ios'
  ? require('../../assets/audio/period.caf')
  : require('../../assets/audio/period.ogg');

export const periodTrack: AddTrack = {
    url: PERIOD_AUDIO_URL,
    title: 'Voicen AI',
    artist: 'Voicen AI App',
    album: 'Voicen AI App',
    artwork: require("../../assets/images/icon.png"),
  };

export const DEFAULT_WEBVIEW_ACTION_PREFIX = "vcnact¬:";

export const FileIconNames: Record<SupportedMimeTypes, string> = {
    [SupportedMimeTypes.PDF]: "file-pdf",
    // [MimeTypes.DOC]: "",
    [SupportedMimeTypes.TXT]: "text-box-outline",
    // [MimeTypes.XLS]: "",
    // [MimeTypes.PPT]: "ppt",
    // [MimeTypes.JPEG]: "image",
    // [MimeTypes.PNG]: "image",
    // [MimeTypes.MP3]: "",
    // [MimeTypes.MP4]: "",
    // [MimeTypes.DOCX]: "",
    // [MimeTypes.XLSX]: "",
    // [MimeTypes.PPTX]: "",
    // [MimeTypes.EPUB]: "",
    // [MimeTypes.KINDLE]: "",
    // [MimeTypes.HTML]: "",
    // [MimeTypes.CSV]: "",
    // [MimeTypes.ZIP]: "",
    // [MimeTypes.JSON]: ""
}

export const TXT_CHUNK_SIZE = 1024 * 8; // 1MB per chunk
export const TXT_ENCODING = 'utf8';
export const TXT_MAX_CHUNKS_IN_MEMORY = 5; // Only keep 5 chunks in memory (current + 2 before + 2 after)
export const BATCH_SIZE = 1; // Example batch size, can be any global const
export const MAX_PAGES = 20;
export const INITIAL_BATCH_SIZE = 1;
export const SELECTED_VOICE_STORAGE_KEY = "selectedVoiceObject";
export const INITIAL_SPEED_STORAGE_KEY = "initialTtsRate";
export const INITIAL_PITCH_STORAGE_KEY = "initialTtsPitch";
export const IS_TTS_INITIALIZED_STORAGE_KEY = "isTtsInitialized";
export const CURRENT_BOOK_ID_STORAGE_KEY = "currentBookId";
export const TTS_OFFLINE_VOICES_STORAGE_KEY = "offlineVoices";
export const ALL_VOICES_STORAGE_KEY = "allVoices";
export const TTS_PREMIUM_VOICES_STORAGE_KEY = "premiumVoices";
export const NOTE_ID_COUNTER_STORAGE_KEY = "noteIdCounter";
export const B64_ENCODING = "base64";
export const FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY = "filesToBeUploadedIds";
export const FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY = "filesToBeDownloadedIds";
export const CURRENT_TRANSFER_ID_STORAGE_KEY = "currentTransferId";
export const CURRENT_TRANSFER_PROGRESS_STORAGE_KEY = "currentTransferProgress";
export const IS_STORAGE_INITIALIZED_STORAGE_KEY = "iSI";
export const PDF_KEY_STORAGE_KEY = "pdfKey";
export const PDF_TEXT_STORAGE_KEY = "pdfText";
export const HAS_PDF_TEXT_STORAGE_KEY = "hPT";
export const ASCENT_CACHE_STORAGE_KEY_PREFIX = "ascentCache_";
export const SUPABASE_STORAGE_URL = "storage/v1/object";
export const DOCUMENTS_BUCKET = "documents";
export const TTS_BUCKET = "tts";
export const MAX_RETRIES = 5; // Limit retries
export const RETRY_DELAY_BASE = 2000; // Start with 2s, increase exponentially
export const DEFAULT_VOICE_LOCAL = "en-US";
export const DEFAULT_VOICE_LANGUAGE_CODE = "en";
export const DEFAULT_VOICE_NAME = "Ethan";
export const VOICES_VERSION_STORAGE_KEY = "voicesVersion";
export const PDF_VIEWER_VERSION_STORAGE_KEY = "vVersion";
export const VOICES_VERSION = "v2";
export const PDF_VERSION = "v1";
export const USER_PREMIUM_STATUS_STORAGE_KEY = "isUserSubscribed";
export const SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY = "sbUserSubStatus";
export const USER_COINS_STORAGE_KEY= "userAvailableCoins";
export const REVENUECAT_APPLE_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_APPLE_API_KEY ?? "";
export const REVENUECAT_GOOGLE_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_GOOGLE_API_KEY ?? "";
export const SUPABASE_AUTH_TOKEN_STORAGE_KEY: string =
  process.env.EXPO_PUBLIC_SUPABASE_AUTH_TOKEN_STORAGE_KEY ?? "sb-your-project-ref-auth-token";
export const ENTERING_ANIMATION_DEFAULT_DURATION = 300;
export const DATABASE_NAME = "voicen_ai";
export const DATABASE_NAME_STORAGE_KEY = "dbname";
export const AUDIO_CACHE_MAX_BYTES = 50 * 1024 * 1024; // 50 MB
export const AUDIO_CACHE_MIN_FREE_BYTES = 5 * 1024 * 1024; // 5 MB
export const TTS_DEFAULT_ERROR_DISPLAY_KEY = "tts.no_internet_connection";
export const THEME_STORAGE_KEY = 'app_theme_preference';
