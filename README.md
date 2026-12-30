<p align="center">
  <img src="docs/brand-logo.png" alt="Home-Swap-Home" width="320" />
</p>

<h1 align="center">Home-Swap-Home</h1>

<p align="center">
  Bilateral house swapping for inter-city relocation in India.<br />
  Built for the NoBroker AI'Thon: a Vite web app, an Express + SQLite backend, and a signed Android APK.
</p>

---

## 1. The problem and the product

When a tenant relocates from Bangalore to Pune, three parties lose money at once. The tenant pays
rent in two cities during the overlap and a brokerage in the new one. The old landlord carries vacant
days. The new landlord has just finished carrying them.

Home-Swap-Home pairs tenants who are moving in opposite directions and turns two independent
transactions into one swap:

- **Bilateral matching.** A candidate ranks high only when their home fits your requirements *and*
  your home fits theirs. One-sided fits sink to the bottom of the deck.
- **Conversational requirement capture.** You describe what you want in plain language
  ("2BHK near Koregaon Park under 40k, moving 1 March") and the backend turns it into a structured,
  machine-matchable requirement set.
- **Tri-party handshake.** Both landlords get a zero-vacancy transition and an NOC path instead of a
  notice period.
- **One codebase, two surfaces.** The same bundle runs as a responsive web app and inside a native
  Android WebView shell distributed as an APK.

---

## 2. Architecture

```
                   Android APK (WebView shell)          Browser
                   in.homeswaphome.swap                     http://localhost:5173
                   ├─ MainActivity.java                 │
                   ├─ JS bridge: haptics, GPS,          │ Vite dev server
                   │  app version, backend URL,         │ (also signs dev requests
                   │  HMAC request signing              │  via /__hsh_sign, loopback only)
                   └─ assets/ = the built web bundle    │
                             │                          │
                             └────────┬─────────────────┘
                                      │  signed HTTPS/HTTP + Bearer session token
                                      ▼
                       Express 5 API — server/ — port 3001
                       ├─ security.js        HMAC app signature, nonce replay guard,
                       │                     session tokens, rate limits, signed upload URLs
                       ├─ liveApi.js         listings, swipes, matches, chat, uploads
                       ├─ ai.js              Gemini client, daily budget cap
                       ├─ nlpStandardizer.js free text → structured requirements (+ fallback)
                       ├─ shareListing.js    public /s/:code pages and homeswaphome:// deep links
                       ├─ downloadPage.js    APK download page with QR code
                       └─ db.js + schema.sql native node:sqlite, seeded with 16 listings
                                      │
                                      ▼
                       SQLite file — server/database.sqlite
                       users · properties · preferences · swaps · messages · event_logs
```

### Frontend (`src/`)

Vanilla ES modules, no framework. Vite 6 builds it; the whole bundle is ~178 KB JS + 71 KB CSS
(54 KB + 14 KB gzipped), with the Leaflet map split into its own chunk.

| Folder | What lives there |
| :-- | :-- |
| `src/components/` | Every screen and overlay: card deck, six-step onboarding, chat, match celebration, KYC, profile, vacation mode, subscription sheet, admin dashboard, live console, tutorial |
| `src/engine/` | Match scoring, requirement conversation and merging, listing rules, geo client, image preparation |
| `src/config/` | API base resolution, request signing, session storage, mobile keyboard handling |
| `src/styles/` | Design tokens and screen styles (red `#FD3752`, slate `#0F172A`) |

### Backend (`server/`)

Express 5 on Node 22+, using the native `node:sqlite` module — no ORM, no database server, no
native build step. Roughly 4,200 lines across nine modules.

### Android (`android/`)

A thin `WebView` shell, built without Gradle or Android Studio: `aapt`, `javac`, `dx`, `zipalign`
and `apksigner` straight from `tools/build_apk.sh`. The signing key for API requests is compiled
into the Java layer, so it never ships inside the web bundle.

---

## 3. Features

### Onboarding — six steps
1. **Account** — name, country code and phone, email, tenant or owner. A "Continue with us" button
   signs in as the built-in sample user and pre-fills a sample home.
2. **City** — tier-1 tiles plus a searchable list of other cities.
3. **Your home** — title, locality (typed or taken from GPS), rent, BHK, furnishing, availability
   date, and a description you can have written for you by Gemini.
4. **Photos** — 4 to 8 photos (more for larger homes). Each is resized in the browser to a longest
   side of 1600 px before upload, so an 11 MB camera photo leaves the phone as roughly 280 KB.
5. **Video tour** — record or upload a walk-through, checked against the photos.
6. **What you want** — a chat that keeps asking until the requirement set is complete, plus a map
   pin and a radius slider (1–25 km).

### Matching and swapping
- Both directions scored 0–100 from graded components: **location 35 · rent 25 · home and lifestyle
  25 · furniture and timing 15**. The bilateral score is the geometric mean of the two directions,
  capped at 99, so a swap ranks high only when both sides gain.
- Swipe right to swap, left to pass, undo the last card, Super Swap to boost.
- Each card shows a per-requirement checklist ("0.1 km from your pin", "₹38,000 within your ₹40,000
  budget") rather than an opaque score.
- A mutual like creates a match, a celebration and a chat thread. New sign-ups are polled every 8
  seconds, so a user who joins after you still appears in your deck.

### Beyond the match
- **In-app chat** with AI reply assistance.
- **KYC flow** — document and selfie capture with a verified seal on the card.
- **Vacation mode** — short-term holiday swaps, presented as a premium feature.
- **Subscriptions** — a freemium tier gate on premium listings and unlimited matches.
- **Share a listing** — `POST /api/share` mints a code served as a public page at `/s/:code` and as
  an `homeswaphome://swap/CODE` deep link into the app.
- **Admin dashboard and live console** — `/admin` (alias `/metrics`), `/admin-console` and the
  `/api/events` stream give live SQLite telemetry, the swap funnel and metrics, all behind
  `ADMIN_TOKEN`.
- **APK download page** — the backend serves the signed APK with a QR code at `/` and
  `/home-swap-home.apk`.

### Buttons marked "Coming soon"
My Profile lists three partner services whose buttons say "Coming soon" and cannot be tapped,
because the services are not connected yet: **Landlord NOC draft**, **Packers & movers**, and
**Rent & deposit escrow**. The list is `SERVICES` in `src/components/myProfileView.js`.

### Security
- Every `/api` request carries `HMAC-SHA256(APP_SIGNING_KEY, METHOD \n PATH?QUERY \n TS \n NONCE \n SHA256(BODY))`.
  Requests older than five minutes or reusing a nonce are refused. Unsigned callers get
  `APP_SIGNATURE_REQUIRED`.
- User-scoped endpoints need the Bearer token issued at sign-up; the user id comes from the token,
  never from the request body, so no one can act as another user.
- Credentials use PBKDF2 (100,000 iterations, SHA-512) and AES-256-GCM.
- Uploaded photos are served only through signed URLs that expire after seven days.
- The server binds to `127.0.0.1` unless `HOST` says otherwise, and the AI endpoints share a daily
  call budget.

---

## 4. Quick start

**Requirements:** Node 22 or newer (for `node:sqlite` and `process.loadEnvFile`).

```bash
npm install
cp .env.example .env        # then fill in the keys, see below
npm run server              # backend  → http://127.0.0.1:3001
npm run dev                 # frontend → http://127.0.0.1:5173
```

Open `http://127.0.0.1:5173`. The database is created and seeded with 16 listings across Bangalore,
Pune, Mumbai and Hyderabad on first run.

The dev server signs API requests on loopback only. Opening the Vite port from another machine will
not work by design: the backend refuses unsigned requests.

### Environment

| Variable | Default | Purpose |
| :-- | :-- | :-- |
| `APP_SIGNING_KEY` | — | HMAC key for the app signature. **Required**, 32+ characters |
| `AUTH_SECRET_KEY` | — | Key for session tokens and signed upload URLs. **Required** |
| `ADMIN_TOKEN` | — | Guards the admin pages and the admin API |
| `GEMINI_API_KEY` | — | Enables AI features; without it the deterministic fallback runs |
| `GEMINI_MODEL` | `gemini-3.6-flash` | Model used for all AI calls |
| `AI_DAILY_CAP` | `3000` | Daily AI call budget |
| `PORT` / `HOST` | `3001` / `127.0.0.1` | Listen address. Set `HOST=0.0.0.0` only for approved LAN use |
| `DB_PATH` | `server/database.sqlite` | SQLite file |
| `UPLOAD_DIR` | `server/uploads` | Photo storage |
| `APK_PATH` | `home-swap-home.apk` | APK served by the download page |
| `PUBLIC_BASE_URL` | — | Base for share links and QR codes |
| `HSH_BACKEND_URL` | — | Backend address compiled into the APK |

Generate a key with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

### Scripts

| Command | Does |
| :-- | :-- |
| `npm run dev` | Vite dev server on 5173 with the API proxy and the dev request signer |
| `npm run build` | Production bundle into `dist/` |
| `npm run preview` | Serve the built bundle |
| `npm run server` | Express API on 3001 |
| `npm run build:apk` | Build, sync assets, compile and sign `home-swap-home.apk` |
| `npm run reset:demo` | Delete live sign-ups, their listings, chats and photos; keep the seed data |
| `tools/go_public.sh` | Put the demo on the internet through a Cloudflare quick tunnel and rebuild the APK with that address |
| `tools/install_on_device.sh` | Push the APK to a connected device over ADB |

---

## 5. API

All paths are prefixed with `/api` and require the app signature. Endpoints marked 🔑 also require
the Bearer session token.

| Method | Path | Purpose |
| :-- | :-- | :-- |
| `POST` | `/users/signup` | Create the profile, listing and requirements; returns the session token |
| `POST` | `/auth/demo-sso` | One-tap sign-in as the built-in sample user |
| `GET` | `/users/:id` 🔑 | Profile, listing and requirements |
| `PATCH` | `/users/:id` 🔑 | Update profile, listing, vacation mode or plan |
| `POST` | `/verify/email` | Email verification code |
| `GET` | `/properties` | Candidate listings for the deck; the shared engine scores them bilaterally |
| `POST` | `/uploads` 🔑 | Raw image upload, 12 MB limit, returns a signed URL |
| `POST` | `/swaps/swipe` 🔑 | Record a like or pass; creates a match on mutual likes |
| `POST` | `/swaps/undo` 🔑 | Undo the last swipe |
| `GET` | `/matches` 🔑 | Match list for a user |
| `GET` | `/matches/:id` 🔑 | One match with its score breakdown |
| `GET` `POST` | `/matches/:id/messages` 🔑 | Chat thread |
| `POST` | `/matches/:id/status` 🔑 | Move the swap through its stages |
| `POST` | `/matches/:id/confirm` 🔑 | Confirm the swap |
| `POST` | `/matches/:id/ai` 🔑 | AI help inside a conversation |
| `POST` | `/nlp/standardize` | Free text to structured requirements |
| `POST` | `/ai/extract-wants` | Requirements from a chat turn |
| `POST` | `/ai/describe` | Write a listing description |
| `POST` | `/ai/assistant`, `/ai/chat-assist` | In-app assistant and reply suggestions |
| `GET` | `/geo/search`, `/geo/reverse` | Locality search and reverse geocoding |
| `POST` | `/share`, `/share/:code/join`, `GET /share/:code` | Shareable listing codes |
| `POST` | `/events/log`, `GET /events` | Telemetry write and live stream |
| `GET` | `/admin/metrics`, `/admin/swaps` | Admin data, `ADMIN_TOKEN` |
| `GET` | `/ml/dataset` | Match features exported for offline analysis |
| `GET` | `/health`, `/healthz` | Liveness |

Public, outside `/api`: `/` (APK download page), `/home-swap-home.apk`, `/s/:code` (shared listing),
`/healthz`, and the admin pages `/admin`, `/metrics` and `/admin-console`.

---

## 6. Android build

```bash
HSH_BACKEND_URL=http://192.168.1.20:3001 npm run build:apk
```

The script builds the web bundle, copies it into `android/assets/`, compiles `MainActivity.java`,
packages the resources, converts the bytecode to Dalvik dex, aligns and signs the APK with `android/debug.keystore` (created on first
run), and verifies the signature. The result is `home-swap-home.apk` (~450 KB).

The copy in this repository was built with a throwaway key and no server address, so rebuild it with your
own `.env` before using it. An APK contains its signing key: do not publish one that uses a key you rely on.

The JS bridge exposes `getPlatform`, `getAppVersion`, `triggerHaptic`, `logEvent`,
`requestLocation`, `getSuggestedBackendUrl`, `setBackendUrl` and the request signer to the web layer.

---

## 7. Repository layout

```
├── android/           WebView shell: manifest, resources, MainActivity.java, built assets
├── dist/              Production web bundle (committed; the APK is built from it)
├── docs/              Tech-stack FAQ, demo script, market research, pitch deck, brand logo
├── public/            Static brand assets copied into the bundle
├── server/            Express API, SQLite schema and access, security, AI, share pages
├── src/               Frontend components, engines, config and styles
├── tools/             APK build, device install, public tunnel, demo reset
├── index.html         App shell
└── vite.config.js     Build config, API proxy, loopback dev request signer
```

More detail: [`docs/tech-stack-faq.md`](docs/tech-stack-faq.md) explains why each piece was chosen,
[`docs/demo-script.md`](docs/demo-script.md) walks the demo, and
[`docs/research/market-research.md`](docs/research/market-research.md) holds the market and
competitor analysis behind the pitch.

---

## 8. Status

A hackathon prototype, complete end to end: sign-up, matching, chat, swap confirmation, sharing and
the Android app all run against the real backend. Known prototype shortcuts: the video tour check is
simulated, KYC is not wired to a real identity provider, and photos and the database live on the
host filesystem. Production would need managed Postgres, object storage, a stable domain, Play
Integrity and a real sign-in provider.
