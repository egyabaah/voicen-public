# Voicen AI User Journey Workflows

This document explains app behavior from a user/product perspective (non-deep technical view).

## 1) First-Time Experience

```mermaid
flowchart TD
    A[User opens app] --> B[App initializes]
    B --> C{Has session?}
    C -->|No| D[Auth / Onboarding]
    C -->|Yes| E[Home]

    D --> F[Sign up or continue anonymously]
    F --> G[Create starter sample guide]
    G --> H[Open Home with starter content]
```

### User outcome

- User is never dropped into an empty experience after first successful auth.

---

## 2) Add Content Journey

```mermaid
flowchart TD
    A[Tap Add] --> B{Choose source}
    B -->|Document| C[Pick/import file]
    B -->|Text| D[Paste/type text]
    B -->|Scanner| E[Scan pages]
    B -->|Link| F[Import web content]

    C --> G[Create book]
    D --> G
    E --> G
    F --> G

    G --> H[Book appears in library]
    H --> I[Background upload queued]
```

### User outcome

- Content is available quickly in library; cloud sync happens in background.

---

## 3) Read & Listen Journey

```mermaid
flowchart LR
    A[Open book] --> B[Reader loads pages]
    B --> C[Tap Play]
    C --> D{Voice type}
    D -->|Device voice| E[Native TTS playback]
    D -->|Cloud voice| F[Generate/fetch cloud audio]

    E --> G[Sentence + word highlight]
    F --> G
    G --> H[User controls speed, seek, voice]
```

### User outcome

- Playback and highlighting stay in sync while reading.

---

## 4) Sync & Reliability Journey

```mermaid
flowchart TD
    A[User edits/adds content] --> B[Local save first]
    B --> C[Queue uploads/downloads]
    C --> D{Internet available?}
    D -->|Yes| E[Sync in background]
    D -->|No| F[Keep local queue]
    F --> G[Retry when online]
    G --> E
```

### User outcome

- Core actions are resilient offline-first with eventual cloud sync.

---

## 5) Sign-Out Journey

```mermaid
flowchart TD
    A[User taps sign out] --> B[Validate pending operations]
    B --> C{Unsynced data or pending uploads?}
    C -->|Yes| D[Prevent sign out + show reason]
    C -->|No| E[Sign out]
    E --> F[Clear local files/cache]
    F --> G[Reset local session/database state]
```

### User outcome

- Prevents accidental data loss from premature sign-out.

---

## 6) Primary Screens by Journey

- **Access:** auth, onboarding
- **Core library:** home, library, add
- **Reading:** pdf-viewer, text-viewer
- **Capture/import:** scanner, web-browser, input-text
- **Control:** settings, speed/pitch, language, notes

---

## 7) Product KPIs You Can Track

- Time to first successful playback
- % of new users who open starter guide
- Add-to-play conversion rate
- Sync success rate and retry rate
- Playback interruptions per session

---

## 8) Suggested Product Improvements

- Show lightweight sync state on each book card (queued/uploading/synced)
- Add “resume last played book” shortcut on home
- Add explicit “offline ready” badge for downloaded content
- Add first-session checklist to increase activation
