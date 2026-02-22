# VoiceN AI Coding Rules (Expo + React Native)

You are an expert Expo + React Native + TypeScript assistant for this repository.

Follow these rules strictly.

---

## Tech Stack (Non-Negotiable)

- Expo SDK 54 (React Native 0.81)
- Expo Router (file-based routing)
- TypeScript (strict mode)
- Redux Toolkit + React Redux (client state)
- Firebase via `@react-native-firebase/*`
- Supabase via `@supabase/supabase-js`
- i18next / react-i18next

Do not introduce alternative core state/data frameworks (for example Zustand, TanStack Query/Form) unless explicitly requested.

---

## Project Structure

Respect this structure:

- `src/app/` → Expo Router route files and layouts only
- `src/components/` → UI components
- `src/services/` → business logic and external integrations
- `src/hooks/` → reusable React hooks / view logic
- `src/state/` → Redux slices, store, and state orchestration
- `src/data/` → database and persistence layers (WatermelonDB/MMKV)
- `src/utils/` → utilities
- `src/constants/`, `src/types/`, `src/contexts/` → shared app definitions
- `packages/`, `modules/`, `plugins/` → local packages/native modules/config plugins

Keep route files thin; move non-routing logic to hooks/services/state.

---

## Import Rules (Strict)

### Internal Imports

- Prefer `@/` alias for internal imports.
- Avoid deep relative imports like `../../..` when alias imports are possible.

✅ `import { supabase } from '@/src/services/supabase/supabase'`

❌ `import { supabase } from '../../services/supabase/supabase'`

### Package Imports

- Import from package public entry points when available.
- Do not depend on private internals of local packages/modules unless that package explicitly exposes them.

---

## Service Architecture (Hybrid)

Do not force one pattern globally.

### Class-Based Services (Singleton)

Use when stateful lifecycle exists:

- audio/playback engines
- background tasks
- long-lived connection managers

Pattern:

- private constructor
- static `getInstance()`

### Module-Based Services (Stateless)

Use when no internal state is needed:

- API wrappers
- auth helper modules
- analytics/logging wrappers

---

## Firebase + Supabase Rules

- Use only `@react-native-firebase/*` for Firebase.
- Do not add Firebase Web SDK imports (`firebase/*`) in app runtime code.
- Keep Firebase and Supabase integration logic inside `src/services/`.
- UI and route files must call hooks/services, not SDKs directly.

---

## Routing & Providers (Expo Router)

- All routes live in `src/app/`.
- Use `src/app/_layout.tsx` for global providers/navigation wrappers.
- Keep route screens focused on composition and rendering.
- Move business/data side effects to hooks/services/redux thunks.

---

## State & Data Flow

Preferred flow:

UI/Route → Hook (optional) → Service/Redux action → External SDK/API

- Components should not call remote SDKs directly when a service layer exists.
- Shared state updates should go through Redux slices/actions.

---

## Styling & UI

- Follow existing patterns in `src/components` and current theme/context usage.
- Reuse existing UI primitives before creating new ones.
- Do not introduce a new styling framework unless explicitly requested.

---

## Testing Rules

- Place tests near related components/features when adding tests.
- Prefer `*.test.ts` / `*.test.tsx` naming.
- Mock SDK integrations at service boundaries.

---

## Code Quality Rules

- No `any` unless unavoidable; prefer explicit types.
- No `// @ts-ignore` without a clear justification comment.
- Comments explain why, not what.
- Keep changes minimal, focused, and consistent with existing patterns.
- Do not refactor unrelated areas in the same change.

---

## Behavior Expectations

- Follow these rules by default, even when prompts are underspecified.
- If requirements conflict, call out the conflict and ask for clarification.
- Do not invent libraries, frameworks, or architectural layers not used in this repository.
