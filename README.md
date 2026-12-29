# Home-Swap-Home

Home-Swap-Home helps people who are relocating swap rented homes with someone moving the other way. You list your home, say what you want in the new city, and swipe through homes ranked by how well the swap works for **both** sides.

Built for a NoBroker contest. This project is not affiliated with or endorsed by NoBroker.

> **Status:** hackathon prototype. Identity checks, video checks and payments are simulated, and the web and Android clients need one missing piece before they can talk to the server. See [Known limitations](#known-limitations).

## Architecture

```mermaid
flowchart LR
    A["Android app<br/>Java WebView"] -->|loads the bundled web app| W["Web app<br/>Vite + vanilla JavaScript"]
    W -->|"/api requests"| S["API server<br/>Node.js + Express 5"]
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
├── index.html, vite.config.js   Web entry point; the dev server proxies /api to port 3001
├── public/                      Logo and favicon
├── src/
│   ├── main.js                  App start-up and tab navigation
│   ├── components/              Screens and dialogs
│   ├── engine/                  Matching, language parsing, listing rules, location
│   ├── config/                  API address, session, keyboard handling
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
├── android/                     Android source and build output
├── dist/                        Built web app
└── home-swap-home.apk           Built Android app (debug-signed)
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

## Buttons marked "Coming soon"

My Profile lists three partner services. Their buttons say "Coming soon" and cannot be clicked, because the services are not connected yet:

| Service | What it will do |
| :--- | :--- |
| Landlord NOC draft | A three-party no-objection certificate the landlord can e-sign, moving the lease to the swap partner |
| Packers & movers | Verified movers for the items that are not being swapped |
| Rent & deposit escrow | Holds both deposits until keys change hands |

The list is `SERVICES` in `src/components/myProfileView.js`.

"Continue with us" on the first screen works differently: it signs in as a built-in sample user and fills in sample details and a sample home. It does not contact an outside login service.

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

`npm run build` builds the **website only**, into `dist/`. It does not start the API server or build the Android app.

## Use the Android app

The built app, `home-swap-home.apk`, is included in this repository, so there is nothing to compile: copy it to an Android phone and install it. The screens are stored inside the app, but listings, sign-in and chat come from the API server, which must be running somewhere the phone can reach.

The server in this repository currently refuses the app's requests even when the address is right; see [Known limitations](#known-limitations).

| Where the app runs | Server address it uses |
| :--- | :--- |
| Android emulator | `http://10.0.2.2:3001`, which is the computer running the emulator |
| Phone connected by USB | `http://127.0.0.1:3001`, after running `adb reverse tcp:3001 tcp:3001` |
| Phone anywhere else | An address you set, as shown below |

To reach a server on your computer from any phone, open a free Cloudflare tunnel to it:

```bash
cloudflared tunnel --url http://localhost:3001
```

Then give the app the address the tunnel prints. It remembers the address until you change it:

```bash
adb shell am start -n in.homeswaphome.swap/.MainActivity -e backend_url https://YOUR-TUNNEL.trycloudflare.com
```

The app has no settings screen for this address yet. To ship an app that works without this step, host the server at a permanent address, set it as the default in `getBackendUrl()` in `MainActivity.java`, and rebuild the app.

The website is separate: `src/config/apiBase.js` expects the server on the same computer or local network, so change it there before hosting the website online.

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

Every `/api` route except the admin ones requires a request signature in the `X-HSH-Ts`, `X-HSH-Nonce` and `X-HSH-Sig` headers. `server/security.js` documents the format.

## Known limitations

- **The clients do not sign requests yet.** The server rejects unsigned `/api` calls, but neither the web app nor the Android source in this repository adds the signature. Listings and sign-in will not load until that is added.
- **Simulated features:** Aadhaar and document checks, video-to-photo matching, subscriptions and the demo sign-in. Do not enter real identity details.
- **Partner services** (movers, landlord NOC, escrow) are not connected yet; see [Buttons marked "Coming soon"](#buttons-marked-coming-soon).
- `server/test_suite.sh` is out of date: it does not sign requests and calls login routes that no longer exist.
- Moving the Java backend to production needs new secrets; the ones in `application.yml` are for development only.

## Credits

Sample home and profile photos are from [Unsplash](https://unsplash.com). Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
