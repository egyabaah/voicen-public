<p align="center"><img src="src/assets/images/icon.png" width="96" alt="Voicen AI app icon"></p>

# Voicen AI

Voicen AI is a cross-platform iOS and Android PDF and document text-to-speech reader built with Expo, React Native, and TypeScript. Designed around an offline-first architecture (WatermelonDB, MMKV, and Redux Toolkit), it combines a custom PDF.js WebView bridge, dual native/cloud audio playback engines with word-level read-along highlighting, on-device ML Kit OCR document scanning, and daily reading engagement tracking.

**Get the app:** [App Store](https://apps.apple.com/app/voicen-ai-text-to-speech/id6743101399) · [Google Play](https://play.google.com/store/apps/details?id=com.manny.voicen)

<p align="center"><img src="docs/images/voice-picker.jpg" width="260" alt="Voice picker listing languages and accents, with offline voices marked"></p>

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
Set `EXPO_PUBLIC_MMKV_SUPABASE_ENCRYPTION_KEY` and `EXPO_PUBLIC_MMKV_SECURE_ENCRYPTION_KEY` to encrypt local MMKV storage. Release builds must reuse the values from earlier releases, or installed apps cannot open their existing storage.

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
npm run typecheck   # TypeScript type check
npm run test:ci     # Jest unit tests
```

CI runs both on every pull request and on pushes to `main`.

## Documentation

- [Architecture, Indexing & State Management](docs/ARCHITECTURE.md)
- [Application Workflows & Architecture](docs/APP_WORKFLOWS.md)
- [User Workflows](docs/APP_USER_WORKFLOWS.md)

## License

Copyright (c) 2024-2026 Emmanuel Gyabaah. All rights reserved. The source is public so it can be read and evaluated; it is not licensed for reuse or redistribution (see [LICENSE](LICENSE)).

Prebuilt `ffmpeg-kit` binaries in `repo/` and `vendor/` remain subject to their upstream LGPL license terms (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#3-third-party-native-binaries-notice-lgpl)).

The PDF viewer in `src/components/pdf/viewer/pdf_source/` is built on [PDF.js](https://github.com/mozilla/pdf.js), Copyright Mozilla Foundation, licensed under the [Apache License 2.0](LICENSES/Apache-2.0.txt). The CMap and standard font files in `custom-assets/assets.bundle/` keep the licences included alongside them.

Other third-party material in this repository:

- The Poppins and Space Mono fonts in `src/assets/fonts/` are licensed under the [SIL Open Font License 1.1](LICENSES/OFL-1.1.txt).
- `src/services/utils/LZString.js` is adapted from [lz-string](https://github.com/pieroxy/lz-string), Copyright Pieroxy, under the [MIT License](LICENSES/lz-string-MIT.txt).
- The `smart-exception` jars in `repo/`, used by the bundled `ffmpeg-kit` Android library, are from [smart-exception](https://github.com/tanersener/smart-exception), Copyright Taner Sener, under the [BSD 3-Clause License](LICENSES/smart-exception-BSD-3-Clause.txt).
