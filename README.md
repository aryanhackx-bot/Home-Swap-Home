# Home-Swap-Home

Home-Swap-Home helps people who are relocating swap rented homes with someone moving the other way. You list your home, say what you want in the new city, and swipe through homes ranked by how well the swap works for **both** sides.

Built for a NoBroker contest. This project is not affiliated with or endorsed by NoBroker.

> **Status:** hackathon prototype. Identity checks, video checks and payments are simulated. See [Known limitations](#known-limitations).

## Architecture

```mermaid
flowchart LR
    A["Android app<br/>Java WebView"] -->|loads the bundled web app| W["Web app<br/>Vite + vanilla JavaScript"]
    W -->|"signed /api requests"| S["API server<br/>Node.js + Express 5"]
    S --> D[("SQLite<br/>node:sqlite")]
    S --> F["Uploaded photos<br/>server/uploads"]
    S -->|"optional"| G["Google Gemini"]
    S --> N["OpenStreetMap Nominatim<br/>place search"]
    J["Alternative Java backend<br/>Spring Boot 3, not used by the app"]
```

| Part | Location | What it does |
| :--- | :--- | :--- |
| Web app | `index.html`, `src/` | Onboarding, swipe deck, matches, chat, profile and admin screens. Plain JavaScript modules, no UI framework. Leaflet draws the map. |
| API server | `server/` | Express REST API: listings, sign-up, swipes, matches, chat, uploads, sharing and admin metrics. |
| Database | `server/schema.sql`, `server/db.js` | SQLite through Node's built-in `node:sqlite`. Seeds 16 sample homes when the database is empty. |
| Matching engine | `src/engine/bilateralMatchEngine.js` | Shared by the web app and the server. |
| Android app | `android/` | A small WebView wrapper with native location, sharing, haptics and file picking. |
| Java backend | `pom.xml`, `src/main/java/` | An earlier, separate Spring Boot implementation. The web and Android apps do not call it. |

### Project layout

```
├── index.html, vite.config.js   Web entry point; the dev server signs /api requests and forwards them
├── public/                      Logo and favicon
├── src/
│   ├── main.js                  App start-up and tab navigation
│   ├── components/              Screens and dialogs
│   ├── engine/                  Matching, language parsing, listing rules, location
│   ├── config/                  API client, session, keyboard handling
│   ├── data/                    Sample data
│   ├── styles/                  CSS
│   └── main/                    Java backend (Spring Boot)
├── server/
│   ├── server.js                Express app, core routes, admin pages
│   ├── liveApi.js               Sign-up, swipes, matches, chat, uploads, assistant
│   ├── shareListing.js          Share links and public listing page
│   ├── security.js              Request signing, sessions, rate limits, admin access
│   ├── ai.js                    Gemini client
│   └── db.js, schema.sql        Database access, schema and sample data
├── android/                     Android source, bundled web app and build.sh
└── dist/                        Built web app
```

## How matching works

The engine scores each direction out of 100: how well their home meets your needs, and how well yours meets theirs.

| Factor | Points |
| :--- | ---: |
| Location (distance from a map pin, or city and locality) | 35 |
| Rent, compared with budget and current rent | 25 |
| Home and lifestyle (size, pets, food, parking, quiet) | 25 |
| Furniture and move-in timing | 15 |

The final score is the geometric mean, `√(yours × theirs)`, capped at 99. One poor direction pulls the score down, so a swap only ranks high when it suits both people.

Two real users match when each likes the other's home. Sample users like back on a Super Swap or a score of 75 or more.

## What Gemini is used for

With `GEMINI_API_KEY` set, Gemini turns free text into requirements, writes listing descriptions, and powers chat summaries, drafts and the swap assistant. Without a key, requirement extraction falls back to built-in rules and the other AI features report that they are not set up.

## Run it locally

You need a recent version of Node.js with `node:sqlite` (tested on Node 25).

1. Install the packages:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project folder:

   ```ini
   # Required, at least 32 characters
   APP_SIGNING_KEY=
   # Recommended: signs session tokens
   AUTH_SECRET_KEY=
   # Optional, at least 16 characters: enables /admin
   ADMIN_TOKEN=
   # Optional: enables the AI features
   GEMINI_API_KEY=
   ```

   `openssl rand -hex 32` generates a suitable value. Never commit this file.

3. Start the API server on port 3001:

   ```bash
   node server/server.js
   ```

4. In a second terminal, start the web app on port 5173:

   ```bash
   npm run dev
   ```

   Open <http://localhost:5173> on the same computer. The dev server refuses API requests from other devices and other websites, because it signs whatever it forwards.

`npm run build` writes the production web app to `dist/`. `npx vite preview` serves it with the same signing. Any other static host needs its own signing proxy in front of the API server.

### Android app

You also need a JDK (11 or newer) and the Android SDK with build-tools and one platform. With `.env` in place:

```bash
./android/build.sh
```

This writes `home-swap-home.apk`, signed with the debug keystore. On an emulator the app finds the server by itself. For a phone connected by USB, forward the port first:

```bash
adb reverse tcp:3001 tcp:3001
```

The APK contains your `APP_SIGNING_KEY`, and anyone who has the file can extract it. Git ignores the APK for that reason. Use a key you can replace, and rebuild the app when you change it.

## Main API routes

| Route | Purpose |
| :--- | :--- |
| `GET /api/properties` | Active listings |
| `POST /api/users/signup` | Create a user, listing and preferences |
| `POST /api/auth/demo-sso` | Sign in as the sample user |
| `POST /api/swaps/swipe` | Like, pass or super-swap a home |
| `GET /api/matches`, `/api/matches/:id/messages` | Matches and chat |
| `POST /api/matches/:id/status`, `/confirm` | Confirm a move with a one-time code |
| `POST /api/ai/extract-wants`, `/api/ai/assistant` | Requirements from text; swap assistant |
| `POST /api/share`, `GET /s/:code` | Create a share link; public listing page |
| `GET /admin` | Metrics dashboard, protected by `ADMIN_TOKEN` |

Every `/api` route except the admin ones requires a request signature in the `X-HSH-Ts`, `X-HSH-Nonce` and `X-HSH-Sig` headers. `server/security.js` documents the format. The Vite dev server adds it for the web app and `MainActivity.signRequest` adds it for Android, so the key is never in the web bundle. Routes that act for a user also need the session token returned at sign-up; `src/config/apiClient.js` sends it.

## Known limitations

- **App signing is a deterrent, not a login.** A key inside an APK can be extracted. User data is protected by session tokens, not by the signature.
- **The Android build has not been tested on a device since signing was added.** Its signing code has been checked against the server.
- The Admin tab inside the app shows built-in fallback figures unless the browser is signed in as admin. Use `/admin` on port 3001 for live metrics.
- **Simulated features:** Aadhaar and document checks, video-to-photo matching, subscriptions and the demo sign-in. Do not enter real identity details.
- **Partner services** (movers, landlord NOC, escrow) are placeholders.
- `server/test_suite.sh` is out of date: it does not sign requests and calls login routes that no longer exist.
- Moving the Java backend to production needs new secrets; the ones in `application.yml` are for development only.

## Credits

Sample home and profile photos are from [Unsplash](https://unsplash.com). Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
