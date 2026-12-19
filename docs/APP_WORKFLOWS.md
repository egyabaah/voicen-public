# Voicen AI App Workflows

This document maps the major runtime workflows in the app based on the current implementation in `src/app`, `src/components`, `src/services`, and `src/state`.

## 1) App Startup & Initialization

```mermaid
flowchart TD
    A[App Launch] --> B["src/app/_layout.tsx"]
    B --> C[Init Sentry]
    B --> D[Load Fonts]
    B --> E[initI18n + renameExistingDatabase]
    D --> F[Hide Splash]
    E --> F
    F --> G[initializeStorage]
    B --> H[Mount Providers]

    H --> H1[Redux Provider]
    H --> H2[ShareIntentProvider]
    H --> H3[Theme + Navigation Wrappers]
    H --> H4[SafeArea + Modal Providers]

    H --> I[AppContent]
    I --> J[dispatch initializeTrackPlayer]
    I --> K["supabase.auth.onAuthStateChange"]
    K --> L[dispatch setAuthState]
```

### Notes
- Auth session state is driven by Supabase auth events.
- Storage bootstrap runs after fonts + i18n are ready.
- Providers establish global state, modal, safe-area, and navigation contexts.

---

## 2) Authentication Workflow

```mermaid
flowchart LR
    A[Auth Screen] --> B[Redux auth thunks]
    B --> C["supabase.auth.signInWithPassword / signUp"]
    C --> D[Session + User]
    D --> E[setAuthState]
    E --> F[App routes as authenticated]

    G[Sign Out] --> H[Check sync guards]
    H --> I{Pending uploads or unsynced DB?}
    I -->|Yes| J[Reject sign out + show message]
    I -->|No| K[clear local files/cache]
    K --> L["supabase.auth.signOut + forceSignOut"]
    L --> M[unsafeResetDatabase]
    M --> N[clear MMKV + reset player state]
    N --> O[route to /auth]
```

### Notes
- Sign-out is guarded by upload/sync status before local teardown.
- Session changes still propagate from `_layout` listener.

---

## 3) New User Sample Book Workflow

```mermaid
flowchart TD
    A[Signup or Anonymous onboarding success] --> B[initializeSampleBookForNewUser]
    B --> C{Sample guide already exists?}
    C -->|Yes| D[No-op]
    C -->|No| E[Create sample PDF/TXT file]
    E --> F[createDefaultBook]
    F --> G{enqueueUpload provided?}
    G -->|Yes| H[enqueue upload in SyncContext]
    G -->|No| I[Done]
```

---

## 4) Content Ingestion Workflow (Add Screen)

```mermaid
flowchart TD
    A[User opens Add Screen] --> B{Source type}
    B -->|Document| C["FileService.pickAndMoveDocument"]
    B -->|Input Text| D[Route to Input Text]
    B -->|Scanner| E[Route to scanner flow]
    B -->|Web Link| F[Route to web browser flow]

    C --> G[createDefaultBook]
    G --> H["enqueueFileUpload(book.id)"]
    H --> I[Route to document viewer]
```

### Notes
- Local file ingestion creates a DB book record first.
- Upload is queued asynchronously via sync context.

---

## 5) Sync Workflow (DB + File Transfers)

```mermaid
flowchart TD
    A[Sync Trigger]
    A -->|Net reachable| B["sync()"]
    A -->|Queue changed| B
    A -->|DB table changes| B

    B --> C{already syncing?}
    C -->|Yes| D[Queue follow-up sync]
    C -->|No| E["_sync"]

    E --> F[syncDB Watermelon]
    F --> G[processFileUploads]
    G --> H[processFileDownloads]

    G --> G1[uploadFileToSupabase]
    H --> H1[downloadFileFromSupabase]
    H1 --> H2[update localPath in Book]

    E --> I{Failure?}
    I -->|Yes| J[retrySync with exponential backoff]
    I -->|No| K[Reset syncing flags]
```

### Notes
- Upload/download queues are persisted in MMKV.
- Sync retries use exponential backoff with max retry cap.

---

## 6) Reader Processing Workflow (PDF/TXT)

```mermaid
flowchart TD
    A[Viewer screen active] --> B[WebViewService bridge]
    B --> C[handleMessageEvent]

    C -->|pagesCount| D["DocumentProcessor.setTotalPageCount"]
    C -->|pageText/batchMessage| E["DocumentProcessor.processPage"]
    C -->|selectedSentence| F[eventEmitter TXT_SENTENCE_CLICKED]

    E --> G{File type}
    G -->|PDF| H["PdfPageManager.processText"]
    G -->|TXT| I["TxtPageManager.processText"]

    H --> J[sentence markers + rects + word markers]
    I --> K[sentence splitting + word count]

    J --> L[StorageService savePage/cache]
    K --> L
    L --> M[TextService fetches sentence batches]
```

### Notes
- `DocumentProcessor` is the central orchestrator for page parsing and cache.
- `TextService` consumes processed pages for sentence navigation.

---

## 7) Playback Workflow

```mermaid
flowchart TD
    A[UI playback action] --> B[PlaybackService]
    B --> C{Engine type}
    C -->|tts| D[TTSEngine]
    C -->|tp| E[TrackPlayerEngine]

    B --> F[setVoice]
    F --> G{voiceId numeric?}
    G -->|No| D
    G -->|Yes| E

    D --> H[react-native-tts events]
    H --> I[word/sentence highlight events]

    E --> J["CloudTTSDownloaderService.generateTTS"]
    J --> K[downloadTtsFromSupabase audio+json]
    K --> L[TrackPlayer queue add/play]
    L --> I

    I --> M["WebViewService.highlightCurrentWord/Sentence"]
```

### Notes
- Playback engine is dynamically switched by voice model format.
- TrackPlayer flow uses cloud-generated TTS assets and local caching.

---

## 8) High-Level End-to-End User Journey

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Screens/UI
    participant S as Services Layer
    participant DB as WatermelonDB/MMKV
    participant SB as Supabase

    U->>UI: Sign in / continue anonymously
    UI->>S: Auth + first-time initializer
    S->>DB: create/load initial book data

    U->>UI: Add a document
    UI->>S: FileService + createDefaultBook
    S->>DB: Persist book + queue upload
    S->>SB: Upload in background sync

    U->>UI: Open reader and press Play
    UI->>S: DocumentProcessor + TextService + PlaybackService
    S->>DB: Read cached pages/metadata
    S->>SB: (if cloud TTS path) fetch generated audio
    S->>UI: Emit highlight/progress/state events
```

---

## 9) Core Flow Owners (Quick Map)

- **Startup/Auth session state:** [src/app/_layout.tsx](src/app/_layout.tsx), [src/services/supabase/supabase.ts](src/services/supabase/supabase.ts)
- **Auth actions + sign-out safeguards:** [src/state/redux/auth/authSlice.ts](src/state/redux/auth/authSlice.ts)
- **Ingestion + file operations:** [src/components/screens/AddScreen.tsx](src/components/screens/AddScreen.tsx), `src/services/io/*`
- **Sync orchestration:** [src/components/contexts/SyncContext.tsx](src/components/contexts/SyncContext.tsx)
- **Reader processing:** `src/services/processors/document/*`, `src/services/webview/*`, [src/services/text/textService.ts](src/services/text/textService.ts)
- **Playback orchestration:** `src/services/playback/*`

---

## 10) Suggested Next Updates

If you evolve architecture, update this file when any of these change:
- New content source or queue behavior
- Playback engine switching logic
- Reader bridge message contract
- Auth/session bootstrap and sign-out constraints
- Sync trigger strategy
