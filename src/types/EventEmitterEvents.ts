export  enum EventEmitterEvents {
    TXT_SENTENCE_CLICKED = "sentenceClicked",
    SELECT_TXT_SENTENCE_PREFIX = "selectSentence",
    HIGHLIGHT_TXT_WORD_PREFIX = "highlightTxtWord",
    PAGE_COUNT_READY = "pageCountReady",
    MPF_SCRIPT_LOADED = "scriptLoaded",
    SPEED_CHANGED = "speedChanged",
    BOOK_COMPLETED = "bookCompleted",
    GO_TO_PAGE = "goToPage",
    TTS_ERROR = 'tts_error',
    AUTO_SCROLLING_DISABLED = 'autoScrollingDisabled',
    AUTO_SCROLLING_ENABLED = 'autoScrollingEnabled',
}

export enum EngagementEvents {
    /** Fired every 5 seconds during playback with current DailyGoal state. */
    GOAL_PROGRESS_UPDATED = 'engagement_goal_progress_updated',
    /** Fired once when the daily goal is first completed. */
    GOAL_COMPLETED = 'engagement_goal_completed',
    /** Fired at the end of a reading session with a summary payload. */
    SESSION_ENDED = 'engagement_session_ended',
    /** Fired when one or more achievements are newly unlocked. */
    ACHIEVEMENT_UNLOCKED = 'engagement_achievement_unlocked',
}