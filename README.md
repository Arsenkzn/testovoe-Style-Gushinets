# PromptTune

A polished Chrome Manifest V3 extension built with WXT, React, TypeScript, `webextension-polyfill`, and plain CSS. It improves prompts through a background request boundary, shows live usage limits, persists drafts, and maintains a local prompt library with search, copy, and delete actions.

## Stack

- Chrome Manifest V3
- WXT
- React + TypeScript
- `webextension-polyfill`
- Plain CSS
- Vitest
- ESLint

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local env file if needed:

   ```bash
   copy .env.example .env
   ```

3. Run the extension in dev mode:

   ```bash
   npm run dev
   ```

   WXT dev mode is configured to avoid auto-opening a browser window, so you can load the generated dev build manually from `.output/chrome-mv3-dev`.

4. Build the production bundle:

   ```bash
   npm run build
   ```

5. Run tests and lint:

   ```bash
   npm run test
   npm run lint
   ```

## Environment

The app is configured for the provided local backend contract:

```env
VITE_BACKEND_MODE=fastapi
VITE_API_BASE_URL=http://localhost:8000
```

## Architecture

- `entrypoints/`: WXT popup, sidepanel, and background entrypoints.
- `src/app/`: React UI, view components, and orchestration hooks.
- `src/lib/api/`: Typed backend client and error normalization.
- `src/lib/background/`: Message handlers and action/sidepanel switching logic.
- `src/lib/storage/`: Local persistence for installation id, library, draft, and UI settings.
- `src/shared/`: Cross-layer types, constants, and pure utility logic.
- `tests/`: Core logic tests for rate-limit state, storage shaping, and API error mapping.

## Project Tree

```text
entrypoints/
  background.ts
  popup/
    index.html
    main.tsx
  sidepanel/
    index.html
    main.tsx
src/
  app/
    App.tsx
    components/
  lib/
    api/
    background/
    storage/
    utils/
  shared/
  styles/
tests/
  error-mapping.test.ts
  library-store.test.ts
  limits.test.ts
```

## Key Decisions

- The popup and side panel share the same React app, which keeps behaviors and styling consistent while allowing different layouts per surface.
- Network requests are routed through the background service worker to keep extension architecture clean and to isolate backend concerns away from UI components.
- Library persistence is local-first via `storage.local`, capped at 200 items, with duplicate prompt pairs moved to the top instead of multiplied.
- The optional side panel flow is explicit: the user must switch modes manually, draft state is persisted, and the background updates action behavior accordingly.
- `POST /v1/prompts` is implemented as a best-effort background sync after local save so library UX stays fast and resilient.

## Tradeoffs

- The "Rate us" CTA uses a placeholder Chrome Web Store URL because this take-home does not include a real listing.
- The library is intentionally local-first to satisfy the requirements and keep the UX responsive if the backend is unavailable.

## Review Notes

- Main requirements were prioritized first; side panel switching was added as an explicit enhancement once the core popup flow was in place.
- Comments in code are intentionally sparse and only used where the behavior is not self-evident.
