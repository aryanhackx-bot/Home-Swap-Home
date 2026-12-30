# Context Handover: NoBroker Swap (AI'Thon)

> **Document Type:** Engineering Context Handover & System Status  
> **Compatibility:** Claude / LLM-ready Context Injection & Human Engineering Reference  
> **Timestamp:** September 19, 2026  
> **Workspace Root:** `/home/nobroker-lt4197/AI'Thon Nobroker Swap`  
> **Primary Ports:** Frontend `5173` (Vite Dev Server), Backend `3001` (Node/Express + SQLite3)

---

## 1. Executive Summary & Product Vision

**NoBroker Swap** is a reverse-relocation house swapping platform built for the NoBroker AI'Thon. It eliminates the traditional double-rent overlap, vacancy loss for landlords, and broker commissions when working professionals relocate across cities (e.g., Bangalore ⇄ Pune, Mumbai ⇄ Hyderabad).

Instead of treating relocations as two independent transactions:
1. **Bilateral Matching:** Uses a dual-utility matching algorithm ($UserHas \leftrightarrow UserWants$) to pair tenants moving in opposite directions.
2. **Tri-Party Landlord Handshake:** Provides zero-vacancy lease transitions and landlord NOC guarantees.
3. **Conversational Onboarding:** Extracts requirements via natural language processing (powered by `@google/genai` / Gemini 2.5 Flash with deterministic fallback).
4. **Standalone Android App:** Built as an edge-to-edge native Android APK embedding the responsive application bundle with Android bridge integration.

---

## 2. System Architecture & Tech Stack

### Frontend Stack
- **Framework:** Vanilla JavaScript (ES Modules), HTML5 semantic markup.
- **Styling:** Vanilla CSS design system with custom CSS tokens (NoBroker Red `#FD3752`, Dark Slate `#0F172A`, Surface `#F8FAFC`). Strictly zero emojis.
- **Build Tool:** Vite 6 (`vite.config.js` configured with dev proxy `/api` $\to$ `http://localhost:3001`).
- **Gesture Engine:** Modern Pointer Events with `setPointerCapture` and `touch-action: none` for smooth card swiping on both desktop and touchscreens.
- **Pencil Tutorial:** Hand-drawn SVG annotations overlay (`Caveat` cursive typography) for onboarding guidance.

### Backend Stack
- **Server:** Express 5 (`server/server.js`) on port `3001`.
- **Database:** Node 22 native SQLite (`server/db.js`) seeded with 16 multi-city properties across Bangalore, Pune, Mumbai, and Hyderabad.
- **Security & Auth:** PBKDF2 with 100,000 iterations + SHA-512, AES-256-GCM symmetric encryption for credential sync.
- **NLP Engine:** `@google/genai` integration in `server/nlpStandardizer.js` with structured JSON schema output and deterministic rule fallback.
- **Admin & Telemetry:** Server-rendered HTML dashboard on `/admin` and `/metrics`, with live auto-refreshing SQLite telemetry log stream from `/api/events`.

### Native Android Subsystem
- **Shell:** Lightweight custom Android shell in `android/` using `android.webkit.WebView`.
- **Packaging Pipeline:** [`tools/build_apk.sh`](file:///home/nobroker-lt4197/AI'Thon%20Nobroker%20Swap/tools/build_apk.sh) using `aapt`, `javac`, `dx`, `zipalign`, and `apksigner`.
- **Current Artifact:** [`nobroker-swap.apk`](file:///home/nobroker-lt4197/AI'Thon%20Nobroker%20Swap/nobroker-swap.apk) (64 KB).

---

## 3. Directory Layout & Key Files

```
├── android/
│   ├── AndroidManifest.xml          # Package: in.nobroker.swap, permissions: INTERNET, ACCESS_NETWORK_STATE
│   ├── assets/                      # Built web bundle (synced from dist/)
│   ├── debug.keystore               # RSA 2048-bit debug signing keystore
│   ├── res/                         # App icons, styles, launch resources
│   └── src/in/nobroker/swap/
│       └── MainActivity.java        # Android Activity with WebChromeClient, WebViewClient & JS Bridge
├── dist/                            # Production Vite bundle (npm run build)
├── nobroker-swap.apk                # Production ready signed Android APK (64 KB)
├── package.json                     # Vite, Express, @google/genai, canvas-confetti, cors
├── server/
│   ├── authEncryption.js           # PBKDF2/AES-256-GCM crypto protocol
│   ├── db.js                        # Native SQLite3 database manager & seeder
│   ├── nlpStandardizer.js           # Gemini API integration & entity extractor
│   ├── server.js                    # Express API server, Admin Dashboard UI, APK download
│   └── test_suite.sh                # Backend endpoint test suite
├── src/
│   ├── components/
│   │   ├── adminDashboard.js        # Frontend Admin Dashboard view
│   │   ├── cardDeck.js              # Gesture-driven Hinge/Tinder card deck (Pointer Events)
│   │   ├── chatListView.js          # WhatsApp-style conversations list
│   │   ├── chatModal.js             # Active bilateral messaging modal
│   │   ├── matchCelebrationModal.js # Mutual swap confetti celebration
│   │   ├── mlInsightsModal.js       # Bilateral match scoring breakdown
│   │   ├── myProfileView.js         # User profile, listing boost & Swap DNA
│   │   ├── nlpDialogModal.js        # Frosted NLP query dialog
│   │   ├── onboardingModal.js       # 5-Step full-screen onboarding wizard + NoBroker SSO
│   │   ├── swapDnaPanel.js          # Bilateral preference key-value form
│   │   ├── swapServicesView.js      # Landlord NOC, packer mover, rent escrow
│   │   └── tutorialOverlay.js       # Pencil sketch UI guide overlay
│   ├── config/
│   │   └── apiBase.js               # Cross-platform URL resolver (WebView vs Dev vs Host)
│   ├── engine/
│   │   ├── bilateralMatchEngine.js  # Dual-utility scoring algorithm (UserHas ⇄ UserWants)
│   │   └── naturalLanguageProcessor.js # Client-side entity parser & conversational state
│   ├── styles/
│   │   ├── admin.css
│   │   ├── cards.css
│   │   ├── main.css
│   │   └── modals.css
│   ├── index.html                   # Mobile frame + desktop dashboard mode container
│   └── main.js                      # Application bootstrap & coordinator
└── tools/
    ├── android-tools/               # Portable aapt, apksigner, dx, android.jar
    ├── build_apk.sh                 # 7-step APK build & sign script
    └── jre/                         # Java 17 OpenJDK runtime
```

---

## 4. Completed & Verified Features

### A. Localhost:5173 API Bootstrap Crash & Freeze Fix
- **Root Cause Identified:** `NaturalLanguageProcessor` evaluated `{ ...database.currentUser.userWants }` during bootstrap when `currentUser` was `null`. This threw an unhandled `TypeError`, caught by `main.js`, triggering a false `Could not connect to backend API` alert and halting DOM rendering.
- **Fix Applied:**
  1. Guarded `NaturalLanguageProcessor` constructor with optional chaining and safe fallback.
  2. Moved `this.db.currentUser` default initialization to the top of `OnboardingModal`.
  3. Replaced the blocking modal `alert(...)` in `src/main.js` with non-blocking fallback data loading.
- **Verification:** Verified via headless Google Chrome DOM dump. Onboarding modal renders immediately with `onboarding-modal-root`, 1-Click NoBroker SSO button, and form inputs.

### B. Dedicated Port 3001 Admin Metrics UI
- **Problem:** Port 3001 metrics returned raw JSON with zero interface.
- **Fix Applied:**
  1. Built a responsive, minimalist Admin Dashboard in `server/server.js` accessible at `http://localhost:3001/admin` and `http://localhost:3001/metrics`.
  2. Added HTTP Content Negotiation to `/api/admin/metrics`: Browser requests (`Accept: text/html`) receive the full Admin Dashboard; API/curl requests receive the JSON payload.
  3. Redesigned `http://localhost:3001/` with direct links to Web App (`:5173`), Admin Dashboard (`/admin`), and APK Download (`/nobroker-swap.apk`).
  4. Red-accented design tokens (`#FD3752`) with zero emojis.
- **Verification:** Verified all 15 endpoints via automated test suite. 15/15 passed with 200 OK.

### C. Touch & Android Swipe Responsiveness
- Upgraded `src/styles/cards.css`: Added `touch-action: none;` and `-webkit-user-select: none;` to `.swap-card`.
- Upgraded `src/components/cardDeck.js`: Replaced conflicting dual-event listeners with unified Pointer Events (`pointerdown`, `pointermove`, `pointerup`) with `setPointerCapture`.
- Lowered swipe activation threshold to 80px for natural flick response.

### D. Pencil-Sketched UI Tutorial Overlay
- Implemented `TutorialOverlay` in `src/components/tutorialOverlay.js` with animated SVG pencil lines and handwriting annotations (`Caveat` cursive font).
- Added a persistent **"How To Use Tutorial"** button to the top toolbar in `index.html`.
- Configured tutorial to trigger automatically upon finishing onboarding.

### E. Emojis Removed Globally
- Systematically removed all emojis from frontend components, alerts, backend logs, and server HTML templates.

### F. Standalone APK Packaging
- Generated signed, aligned APK [`nobroker-swap.apk`](file:///home/nobroker-lt4197/AI'Thon%20Nobroker%20Swap/nobroker-swap.apk) (64 KB).

---

## 5. Tasks Assigned But NOT YET Completed or Verified

| # | Task Description | Current Status | Blockers / Next Steps |
|---|------------------|----------------|-----------------------|
| 1 | **Physical Device Installation via ADB** (`adb install -r nobroker-swap.apk`) | Pending physical USB connection | When user reconnects phone via USB with USB debugging enabled, run `adb devices` followed by `adb install -r nobroker-swap.apk`. |
| 2 | **Full Real-Time Onboarding Flow Test on Physical Android Phone** | Verified on Chrome Headless, Pending Device Run | User requested to use the app on their phone "like a new user" to experience the 5-step onboarding, camera/video mock, and swipe gestures natively. |
| 3 | **Local Wi-Fi Port Forwarding / LAN Access** | Explicitly Deferred by User | User commanded not to expose or port-forward to local Wi-Fi yet. Once ready, update `apiBase.js` and start Vite with `--host` to expose `192.168.x.x:5173` and backend `192.168.x.x:3001`. |
| 4 | **IDE Internal Browser Subagent Driver Alignment** | Driver version mismatch in IDE runtime (`~/.cache/ms-playwright-go`) | Antigravity IDE's internal `browser_subagent` runs Go-based Playwright expecting version `1.57.0`. Headless Google Chrome (`/usr/bin/google-chrome`) works natively on the OS and should be used for browser validation tasks instead. |
| 5 | **Live Gemini API Key Execution** | Fallback Rule-Engine Active | Backend uses deterministic regex rule-engine fallback in `server/nlpStandardizer.js`. When `GEMINI_API_KEY` is provided in environment, it switches automatically to `@google/genai` Gemini 2.5 Flash model. |

---

## 6. Future Scope (Mentioned Across Prompts)

The following items were identified from user prompts for future iterations:

### 1. Landlord Tri-Party Real-Time Digital Signing & Legal NOC
- Currently, landlord NOC generation is simulated via `SwapServicesView` and SQLite `zeroVacancyNocCount`.
- **Future Scope:** Integrate IndiaStack / Aadhaar eSign or DocuSign API to generate legally binding 3-party novation agreements directly transferring the tenancy contract without security deposit lockup.

### 2. Live WebSocket Chat & WebRTC Calling Between Swappers
- Currently, `ChatListView` and `ChatModal` use local SQLite storage for messages.
- **Future Scope:** Integrate Socket.io or WebSockets on port 3001 to enable instant messaging, photo sharing of flat utility bills, and 1-on-1 WebRTC video walkthroughs between matched tenants.

### 3. Production Video & Photo Computer Vision Verification
- Currently, Step 3 (video recording) uses a 60-second delay with laser scan animation, and Step 4 (photos) simulates vector comparison.
- **Future Scope:** Connect to a multimodal model (Gemini 2.5 Flash / Pro Vision) to compare uploaded property photos against extracted video frames, verifying that the property is genuine and matches the stated layout and condition.

### 4. Continuous ML Ranker Fine-Tuning
- The backend currently exports 6 synthesized samples via `/api/ml/dataset`.
- **Future Scope:** Pipeline swap interaction events (`ui_interaction`, `ml_inference`) into an offline PyTorch or LightGBM model to dynamically weight commute distance, furniture match, and budget variance.

### 5. LAN / Staging Deployment
- Enable port forwarding to allow other devices on the local Wi-Fi network to test the app before cloud deployment.

---

## 7. Operational Runbook

### Starting the Servers

#### 1. Backend Server (Port 3001)
```bash
cd "/home/nobroker-lt4197/AI'Thon Nobroker Swap"
node server/server.js
```
*Health Check:* `curl http://localhost:3001/api/health`

#### 2. Frontend Dev Server (Port 5173)
```bash
cd "/home/nobroker-lt4197/AI'Thon Nobroker Swap"
npm run dev
```
*Vite dev proxy forwards `/api/*` to `http://localhost:3001`.*

### Building & Packaging APK
```bash
cd "/home/nobroker-lt4197/AI'Thon Nobroker Swap"
bash ./tools/build_apk.sh
```

### Installing APK on Connected Android Phone
```bash
adb devices
adb install -r nobroker-swap.apk
```

### Running Automated Endpoint Verification
```bash
node -e '
async function verify() {
  const eps = [
    "http://localhost:3001/admin",
    "http://localhost:3001/metrics",
    "http://localhost:3001/api/health",
    "http://localhost:3001/api/properties",
    "http://localhost:3001/api/admin/metrics?format=json",
    "http://localhost:5173/"
  ];
  for (const url of eps) {
    const res = await fetch(url);
    console.log(url, "->", res.status);
  }
}
verify();
'
```

---

## 8. Critical Constraints to Remember

1. **Zero Emojis Policy:** Do not add emojis to any part of the UI, backend responses, console logs, or documentation.
2. **No Playwright Spec Files:** The user ordered `tests/e2e.spec.js` deleted. Do not recreate or run `playwright test` commands. Use headless Google Chrome (`google-chrome --headless=new`) or Node scripts for verification.
3. **No Unrequested Port Forwarding:** Do not bind or expose ports to public tunnels or local Wi-Fi without explicit user approval.
4. **Resilient Error Handling:** Never use blocking JavaScript `alert()` calls in startup code. Always provide graceful fallbacks.
