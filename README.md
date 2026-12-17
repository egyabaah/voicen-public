# VoiceN

VoiceN is a cross-platform iOS and Android PDF and document text-to-speech reader built with Expo, React Native, and TypeScript. Designed around an offline-first architecture (WatermelonDB, MMKV, and Redux Toolkit), it combines a custom PDF.js WebView bridge, dual native/cloud audio playback engines with word-level read-along highlighting, on-device ML Kit OCR document scanning, and daily reading engagement tracking.

> **Repository note:** This public snapshot preserves the pre-pivot VoiceN codebase (`c72197c`, Expo SDK 54 / React Native 0.81) and its full 2024–2026 commit history (18+ months of manual mobile engineering from July 2024 through v0.6.0 in December 2025, followed by August 2026 refactoring, workflow documentation, and engagement features). Secrets, `.env` history, and Firebase credential files were stripped before export.

## Architecture & Key Features

- **Dual Playback Engine (`src/services/playback/`)**: `PlaybackService` and `PlaybackEngineBase` swap cleanly between native device speech (`TTSEngine`) and cloud audio tracks (`TrackPlayerEngine`) with background playback, lock-screen controls, and a 5-sentence lookahead prefetch queue (`Queue<TSentenceDetail>`).
- **Custom PDF.js WebView Bridge (`src/services/webview/`, `src/services/processors/document/`)**: `RequestResponseManager` provides promise-based async RPC over `react-native-webview` paired with an action-dispatch message handler (`webviewMessageHandler`), supporting lazy PDF range-request chunking, TXT chunk loading, and FIFO page eviction in `DocumentProcessor`.
- **Offline-First Storage & Encryption (`src/data/`, `src/components/utils/encryption/`)**: WatermelonDB models for books, notes, folders, and reading sessions alongside MMKV key-value storage, Redux Toolkit slices, Supabase sync, and local AES encryption helpers.
- **Native Mobile Engineering (`plugins/`, `patches/`, `withCopyFfmpegAndroidModule.js`)**: Custom Expo config plugins (FFmpegKit bundling, optional camera permissions, native Android module copying) and `patch-package` fixes—including Android 16 64 KB memory-page alignment patches for ML Kit (`@react-native-ml-kit/*`) and an Expo SDK 54 compatibility patch for `@morrowdigital/watermelondb-expo-plugin`.
- **On-Device OCR & Document Scanning (`src/app/`, `src/components/utils/`)**: Camera capture and image-to-PDF conversion with ML Kit text recognition and language identification.
- **Engagement & Localization (`src/services/engagement/`, `src/i18n/`)**: Daily reading streaks (`StreakService`), configurable time/sentence goals (`ReadingGoalService`), achievements (`AchievementService`), and multi-language i18n.

## Repository Layout

```text
src/
  app/                 Expo Router routes and root layout
  components/          UI screens, viewers, engagement widgets, and utilities
  data/                WatermelonDB schema/models/services and MMKV storage
  data-structures/     Custom FIFO two-stack Queue
  hooks/               React hooks (theme, engagement, player)
  i18n/                Localization setup and translation bundles
  services/
    playback/          PlaybackService, TTSEngine, TrackPlayerEngine, helpers
    processors/        DocumentProcessor, PdfPageManager, TxtPageManager, TextUtils
    webview/           RequestResponseManager and action-dispatch handler
    engagement/        StreakService, ReadingGoalService, AchievementService
    supabase/          Supabase client with MMKV session persistence
  state/redux/         Redux Toolkit store and slices
plugins/               Custom Expo config plugins (ffmpegkit, camera)
patches/               patch-package native patches (ML Kit, WatermelonDB, FFmpegKit, Xcode)
firebase/              Template config files (copy and fill for native builds)
docs/                  Application and user workflow documentation
```

## Local Setup

### Prerequisites
- Node.js 20+ and npm
- Xcode (for iOS native builds) or Android Studio / JDK (for Android native builds)

### 1. Install dependencies
```bash
npm ci
```

> **Note:** `package.json` references two custom GitHub forks (`github:egyabaah/ffmpeg-kit` and `github:egyabaah/react-native-tts#progress-event-fix`) for audio packaging and TTS progress event fixes.

### 2. Configure environment variables & templates
```bash
cp .env.example .env
```
Fill in your Supabase URL/anon key and any optional client keys (`EXPO_PUBLIC_REVENUECAT_*`, `EXPO_PUBLIC_SENTRY_DSN`).

For native iOS/Android Firebase builds, copy the templates and add your own Firebase app config files, plus your Apple Team ID / EAS project ID in `app.json`:
```bash
cp firebase/google-services.json.example firebase/google-services.json
cp firebase/GoogleService-Info.plist.example firebase/GoogleService-Info.plist
```

### 3. Start the dev server
```bash
npm start
```

## Running Tests

```bash
npm run test:ci
# or
npx jest --watchAll=false
```

## Documentation

- [Architecture, Indexing & State Management](docs/ARCHITECTURE.md)
- [Application Workflows & Architecture](docs/APP_WORKFLOWS.md)
- [User Workflows](docs/APP_USER_WORKFLOWS.md)

## License

Released under the [MIT License](LICENSE). Prebuilt `ffmpeg-kit` binaries in `repo/` and `vendor/` remain subject to their upstream LGPL license terms (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#3-third-party-native-binaries-notice-lgpl)).
