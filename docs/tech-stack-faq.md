# NoBroker Swap: Tech Stack and FAQ

A reference for questions from the audience. Everything here describes what is built and running today. Where something is simulated or planned, the answer says so plainly.

## At a glance

| Layer | What we use |
|---|---|
| Android app | Android WebView shell in Java (min Android 5.0, target 13), signed APK, built with `aapt`, `javac`, `dx`, `zipalign` and `apksigner` |
| Web app | Vanilla JavaScript (ES modules), Vite 6, hand-written CSS design system (Poppins and Source Sans 3) |
| Backend | Node.js 22 with Express 5 |
| Database | SQLite (Node's built-in `node:sqlite`), running locally |
| AI | Google Gemini 3.6 Flash through `@google/genai` |
| Maps | Leaflet with OpenStreetMap tiles; Nominatim for place search |
| Matching | Our own bilateral scoring engine (rule-based, no trained model) |
| Security | Signed requests (HMAC-SHA256), per-user session tokens, bound SQL parameters, signed photo URLs, rate limits |
| Hosting | The backend runs on our laptop; a Cloudflare tunnel makes it reachable from the internet |

Runtime dependencies are deliberately few: `express`, `cors`, `@google/genai`, `leaflet`, `qrcode`, `canvas-confetti`.

---

## Product and architecture

**What is NoBroker Swap, in one sentence?**
Two tenants moving between cities in opposite directions match, chat with AI help, agree terms and swap homes, with no brokerage, no double rent and no vacant days for the landlords.

**How is the app built?**
The user interface is a web app written in plain JavaScript. It ships inside a thin Android app (a `WebView` in `MainActivity.java`). The Java layer adds what a web page cannot do reliably: native location, camera and file picking, the share sheet, opening the NoBroker app, and holding the request-signing key.

**Why a WebView shell and not native Kotlin or a framework like React Native?**
Speed. One codebase serves the phone app, the browser version and the desktop demo view, so a change is built and tested once. The trade-off is that it is not a fully native UI. For a prototype this was the right call. A production app could keep the same backend and move the interface to Kotlin or Flutter.

**Why no frontend framework?**
The app is a handful of screens with clear state. Plain modules keep the bundle small (about 440 KB for the whole APK) and fast on cheap phones.

**Why SQLite?**
It needs no server, sits in one file, and handles our load easily. The database layer is one class (`db.js`), so moving to PostgreSQL later is contained. Queries use bound parameters and simple table access, so a move would not be a rewrite.

**How many API endpoints are there?**
About 40. They cover sign-up and profiles, listings, swiping and matching, chat, swap status and OTP confirmation, subscriptions, sharing, geocoding and the AI features.

---

## Matching and "ML"

**How does matching work?**
Every pair of homes is scored in two directions: how well the other home fits what you want, and how well your home fits what they want. The final score is the geometric mean of the two, so a swap ranks high only when it works for both people.

Each direction is scored out of 100:

| Part | Weight |
|---|---|
| Location (distance from your map pin, or city and locality) | 35 |
| Rent (within budget, and how close to your current rent) | 25 |
| Home and lifestyle (BHK, pets, food, parking, quiet for work-from-home, custom needs) | 25 |
| Furniture and timing (furnishing, furniture swap, move-in date) | 15 |

**Is this machine learning?**
No, and we say so. It is a transparent, hand-weighted scoring model. We chose that on purpose: it can explain itself ("this home meets 5 of your 6 requirements"), which suits a trust product. The backend also exports a feature dataset (`/api/ml/dataset`) so a learned ranker can be trained later from real swipe and swap outcomes.

**Why are there no percentages on the cards?**
People react badly to a single opaque number. The cards show a tick or a cross for each requirement instead. The score exists only inside the ranking and the match decision.

**How does the map pin work in matching?**
You drop a pin and choose a radius (1 to 25 km). Homes inside the radius rank by distance from the pin (great-circle distance). Homes outside it are hidden, and when you run out, the app offers to widen the range.

**When do two people match?**
Between two real sign-ups, when both have swiped right on each other's home. Our seeded demo homes stand in for other people and "like back" when the fit score is 75 or higher.

**How do new homes reach people who are already using the app?**
Each phone refreshes the home list every 8 seconds and whenever the app returns to the foreground, then merges new homes into the deck without disturbing the card on screen.

---

## AI (Gemini)

**What does AI do in the product?**
- Turns plain English into structured requirements ("should have an EV charger" becomes Parking: EV Charger).
- Asks a follow-up when a place is unclear instead of guessing (for example "New Noida").
- Writes listing descriptions from a few notes.
- In chat: summarises the conversation, drafts a swap agreement, handover checklist or landlord NOC request, and answers questions.
- Reads the chat to detect when two people have casually agreed, and warns when personal details are shared too early.
- Powers the Swap Assistant, which knows your home, your wants and your best candidates.

**Which model, and why?**
Gemini 3.6 Flash: fast, inexpensive and good at structured output. The model name is a setting (`GEMINI_MODEL`), so it can change without code changes.

**What if Gemini is down or the key is missing?**
Requirement extraction falls back to a rule-based parser, so onboarding still works. Chat drafts and the assistant show a clear "AI is not set up" message.

**Do you use AI to verify photos or videos?**
No. That was a deliberate decision: it is too expensive per call. The video step in onboarding is a placeholder for NoBroker's Iris camera AI, which we would integrate.

**How do you control AI cost on a public link?**
Per-visitor rate limits on AI endpoints, and a server-wide daily cap on AI calls (3,000 by default, configurable).

**Does the AI decide anything on its own?**
No. It drafts, summarises and flags. Users choose what to send, sign and agree. Drafts always end with "this is a draft, not legal advice".

---

## Trust and verification

**How do you verify people and homes?**
Property title checks cost roughly ₹10,000 to 15,000 per document in India, and a tenant does not own the title anyway. So we verify the person and their right to live there:

| Check | Status |
|---|---|
| Aadhaar eKYC (OTP) | Prototype: the flow is built, the OTP check is simulated |
| Electricity bill OCR (name and address must match eKYC and the listing) | Planned, next step |
| NoBroker Iris camera AI during the video tour | Needs NoBroker to integrate |
| NoBroker property API cross-check | Future scope, no endpoint yet |

**What is verified today, for real?**
The email format check is currently switched off for the demo (one setting turns it back on). Photos are stored and served through signed links. Everything labelled "verified" beyond that is a prototype flow, not a real check.

**How do you stop people sharing personal details too early?**
Every chat shows a caution banner. A pattern check flags phone numbers, emails, ID numbers and bank details. The banner clears only after an AI-drafted document exists and the AI sees the two people have agreed.

**How is a swap confirmed?**
One person marks the swap as "in the process of moving". The app generates a 6-digit code, shown in that person's My Profile and valid for 5 minutes. Their partner must enter it. Only then do both listings leave Explore. Accounts and chats stay.

---

## Security

**Can anyone call the backend?**
No. Every `/api` request must be signed by the installed app: an HMAC-SHA256 over the method, path, timestamp, a one-time nonce and a hash of the body. Requests older than 5 minutes, reused nonces and altered bodies are rejected. The signing key lives in the Android app's Java code, not in the web bundle.

**Can one user see or change another user's data?**
No. Each user gets a signed session token at sign-up. The server takes the user id from the token and ignores any user id in the request, so users can only read and change their own account, matches, chats and swap codes.

**What about SQL injection?**
All queries use bound parameters. Every path segment and identifier is validated against a strict pattern before it can reach a query. The few places that name a table or column use a fixed allow-list. We test injection attempts, prototype-pollution payloads and non-image uploads as part of the security tests.

**Are uploaded photos public?**
No. Photos are served only through signed links that expire, handed out inside API responses.

**What is public?**
The download page, the APK, a health check, and shared-listing pages. Admin pages need a password.

**What is the honest limit of this design?**
The app is downloadable by anyone, so a determined person could extract the signing key from the APK. The signature stops casual and bulk access; user tokens, validation and rate limits are the second layer. Play Integrity attestation would be the next step.

**What do other users see about me?**
Your name, photo, role, home details and preferences. Not your email, phone, Aadhaar details, chats, swap codes or plan. We have identified further tightening (rounding map coordinates, hiding the search-pin address, showing first name plus initial) and can apply it.

---

## Growth and monetisation

**How does the platform grow by itself?**
A swap needs a counterpart. Owners share a listing link on WhatsApp or social media; the public page shows the home and its only action is joining the app. Anyone who wants to swap must sign up and verify, so each new listing pulls the other side in. The sharer's profile counts views and joins.

**What are the revenue tiers?**
| Plan | Price (placeholder) | What it does |
|---|---|---|
| Free | ₹0 | Homes up to ₹45,000 a month, unlimited swipes and chat, AI drafts |
| Swap Plus | ₹299 a month | Unlocks premium homes above ₹45,000, more Super Swaps |
| Swap Elite | ₹799 a month | Adds Vacation Swap, priority placement |

Plus about ₹2,000 per swap in NoBroker services (NOC draft, deposit escrow, movers). Prices and the ₹45,000 threshold are placeholders to be tuned with NoBroker's data.

**Is Vacation Swap built?**
No. The tab explains the feature and says it is under construction.

---

## Deployment and operations

**Where does it run?**
The backend and database run on a laptop. A Cloudflare quick tunnel gives the app a public HTTPS address without opening any router port, and the backend only listens on the laptop itself.

**What are the limits of that setup?**
- The address changes whenever the tunnel restarts, and Cloudflare can drop free tunnels at any time. A permanent domain removes this.
- It works only while the laptop is on and online.
- One SQLite file on one machine is a demo setup, not production.

**What does production look like?**
Containerised backend (Docker), a managed database (PostgreSQL), object storage for photos, a stable domain, Play Store distribution with Play Integrity, and SSO with NoBroker's accounts.

**How is it tested?**
Browser tests at phone size run the full two-user story: sign-up, matching, chat, AI drafting, the OTP confirmation, subscriptions and sharing (44 checks). A separate security suite (37 checks) attacks the backend: unsigned and replayed requests, forged tokens, cross-user access, SQL injection, bad uploads and admin access.

---

## What is real and what is a prototype

| Real and running | Prototype or simulated |
|---|---|
| Sign-up, live database, photo uploads | Aadhaar eKYC OTP (any 6 digits accepted) |
| Bilateral matching, map pin and radius | Video verification (no AI check) |
| Live chat between two phones | Electricity-bill OCR (planned) |
| Gemini requirement extraction, drafts, assistant | Landlord NOC e-signing |
| 5-minute OTP swap confirmation | Payments and subscriptions (no money moves) |
| Signed, locked-down backend | Seeded demo homes standing in for other users |
| Shareable listing links, public download page | Vacation Swap (under construction) |
| Freemium locking of premium homes | NoBroker sign-in (mocked) and property API (no endpoint yet) |

---

## Likely tough questions

**"Can't a landlord just refuse the swap?"**
Yes, and that is why the flow includes a landlord NOC step. A swap is two landlords each accepting a new tenant on the same day, not a transfer of ownership. Landlord approval is a required stage, and consent would be one of the verification layers with NoBroker's landlord data.

**"What if only one side of a corridor has users?"**
That is the liquidity problem for any marketplace. We address it by launching on NoBroker's existing base, expanding the search radius, and using shared links that pull counterparts in. The pilot is proposed on two busy corridors for that reason.

**"Is a swap legally valid?"**
Our drafts are not legal advice and say so. The landlord NOC and agreement need review by NoBroker's legal team for each state; we flagged this as an open item.

**"Why should tenants trust an app they installed from a link?"**
The download page shows the file's SHA-256 checksum for verification. For real distribution the app would go through the Play Store.

**"How do you handle data privacy?"**
Contact details are never shown to other users and chats are private to the two people. We are open about the current gaps (exact coordinates, search-pin address) and have a defined plan to close them.
