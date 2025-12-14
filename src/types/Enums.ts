export enum LabelTextDirection {
    TOP = -23,
    BOTTOM = 0
}

export enum AuthFieldNames {
    EMAIL = "email",
    PASSWORD = "password",
    CONFIRM_PASSWORD = "confirm_password"
}

export enum CustomPlayBackState {
    PLAYING = "playing",
    PAUSED = "pause",
    BUFFERING = "buffering",
    STOPPED = "stopped"
}

export enum Routes {
    HOME = "/",
    INPUTTEXT = "/(app)/input-text",
    ADD = "/(app)/(tabs)/add",
    ADD_LINK = "/(app)/web-browser",
    DOCUMENT_SCAN = "/(app)/(scanner)/camera",
    DOCUMENT_SCAN_PREVIEW = "/(app)/(scanner)/preview",
    NOTES = "/(app)/(tabs)/notes",
    LIBRARY = "/(app)/(tabs)/library",
    ONBOARDING = "/auth",
    SIGNUP = "/auth/sign-up",
    SIGNIN = "/auth/sign-in",
    FORGOT_PASSWORD = "/auth/forgot-password",
    DOCUMENT_VIEWER_PREFIX = "/(app)/document/",
    SETTINGS = "/(app)/settings",
    AUTH = "/auth",
    NOTE_VIEWER_PREFIX = "/(app)/note/",
}

export enum VoiceFilters {
    ALL = "all",
    OFFLINE = "offline",
    PREMIUM = "premium",
    FREE = "free"
}

export enum ThemeMode {
    LIGHT = "light",
    DARK = "dark",
    SYSTEM = "system"
}
