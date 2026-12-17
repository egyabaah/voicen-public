# VoiceN Architecture & Design Notes

This note summarizes the indexing contract, state-management boundaries, and third-party native binary licensing in the pre-pivot VoiceN codebase.

## 1. Indexing Convention

- **Internal services (`TextService`, `DocumentProcessor`, `StorageService`, `PdfPageManager`, `TxtPageManager`)**: all `pageIndex` and `sentenceIndex` values are **0-based**.
- **PDF.js WebView boundary (`webviewService.ts`, `DocumentProcessor`)**: PDF.js uses **1-based** page numbers. Conversion between 0-based `pageIndex` and 1-based `pageNumber` happens at the WebView boundary (e.g. `webViewService.getPageText(pageIndex + 1)` and `pageIndex = pageNumber - 1` when ingesting extracted PDF pages).
- **Batch cursor tracking (`TextService`)**: `fetchSentenceBatch()` derives `lastAddedSentencePageIndex` and `lastAddedSentenceIndex` directly from the final returned `TSentenceDetail` item so partial batches, cross-page batches, and exact page boundaries stay consistent without manual `- 1` clamping.

## 2. State Management Roles

VoiceN evolved iteratively as a solo product, using five complementary state/persistence mechanisms each scoped to a specific concern:

| Layer | Role | Examples |
| --- | --- | --- |
| **WatermelonDB (`src/data/wmdb/`)** | Offline-first relational persistence and cloud sync | Books, notes, folders, reading sessions |
| **MMKV (`src/data/rnmmkv/`)** | Synchronous key-value storage for hot paths | Compressed page text cache, ascent cache, selected voice/rate, reading streaks & daily goals, Supabase auth session |
| **Redux Toolkit (`src/state/redux/`)** | Reactive cross-screen UI state | Auth session, active player state, scanner state, engagement dashboard state |
| **React Context (`src/contexts/`)** | Component-tree scoped providers | Theme palette (`ThemeContext`), safe-area insets, modal management |
| **Singleton Services (`src/services/`)** | Long-lived native lifecycles | `PlaybackService` (native TTS / `TrackPlayer`), `DocumentProcessor`, `WebViewService`, `TextService` |

### Planned Team-Scale Consolidation (v2)
For a multi-engineer team or stricter unit-test isolation without module mocking:
1. **Constructor injection for singletons**: pass `DocumentProcessor`, `StorageService`, `BookService`, and `TextService` via constructor parameters (defaulting to `.getInstance()` in production) rather than resolving globals inside constructors.
2. **Typed event subscriptions over global `EventEmitter`**: replace stringly-typed `eventEmitter.on/emit` channels between playback engines and `ReadAlongText` with scoped listener registries or Redux/hook subscriptions.

## 3. Third-Party Native Binaries Notice (LGPL)

Prebuilt FFmpeg-kit artifacts under `repo/` (`audio_binary-6.0-2.aar`) and `vendor/` (`ffmpeg-kit-ios-audio.podspec`) are included for offline audio processing and packaging. Those FFmpeg-kit binaries are distributed under the **GNU Lesser General Public License (LGPL)**; any downstream redistribution must preserve the corresponding LGPL notices and source-availability terms (or fetch the artifacts dynamically at build time).
