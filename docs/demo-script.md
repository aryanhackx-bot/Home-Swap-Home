# NoBroker Swap: Live Demo Script

Two people sign up live, on two devices, and find each other as their best swap.
Everything runs locally: the backend and SQLite database on the laptop, the app on a phone over USB and in a laptop browser.

## 1. Setup (5 minutes before the demo)

```bash
cd "/home/nobroker-lt4197/AI'Thon Nobroker Swap"
node server/server.js                 # backend + database on 127.0.0.1:3001 (reads GEMINI_API_KEY from .env)
npx vite --host 127.0.0.1             # web app on http://localhost:5173 (second terminal)
adb reverse tcp:3001 tcp:3001         # phone reaches the laptop backend over USB
```

- **Device 1 (phone, APK):** Sneha. Open NoBroker Swap. If a previous demo account opens, clear it with `adb shell pm clear in.nobroker.swap`.
- **Device 2 (laptop browser):** Arjun. Open http://localhost:5173 in a private window.
- Admin view for the audience: http://localhost:3001/admin (sign-ups, matches and events appear live).

## 2. The two personas

They are built to be each other's best match: opposite cities, the same size home, both within budget, the same move-in date, and each has one special requirement that only the other's home meets.

| Step | Sneha (phone) | Arjun (laptop) |
|---|---|---|
| Name | Sneha Kulkarni | Arjun Mehta |
| Mobile | +91 98450 12345 | +91 99001 23456 |
| Email | any real address you can type, e.g. `sneha.demo@gmail.com` | e.g. `arjun.demo@gmail.com` |
| I am a | Tenant | Tenant |
| City (step 2) | Pune | Bangalore |
| Listing title | Bright 2BHK with study room near Koregaon Park | Airy 2BHK with terrace garden in Koramangala |
| Locality | Koregaon Park | Koramangala 5th Block |
| Monthly rent | 37000 | 38000 |
| Configuration | 2 BHK | 2 BHK |
| Furnishing | Fully Furnished | Fully Furnished |
| Available from | 1 Nov 2026 | 1 Nov 2026 |
| Description (or tap Write with AI after typing these notes) | Quiet lane, separate study room for work from home, 10 minutes to Koregaon Park. | Terrace garden, bright living room, walk to Forum Mall and 80 Feet Road cafes. |
| Photos | 4 photos from the gallery | 4 photos |
| Video | Record or pick any short clip | Any short clip |

**Step 6: tell the assistant what you want.** Type these one message at a time. The assistant asks for anything missing.

| Sneha (moving to Bangalore) | Arjun (moving to Pune) |
|---|---|
| `2BHK near Koramangala, Bangalore` | `2BHK near Koregaon Park, Pune` |
| `under 40k` | `under 40k` |
| `1 November` | `1 November` |
| `must have a terrace garden` | `I need a separate study room for WFH` |

To show the location check, first type `Want flats near New Noida`. The assistant asks where exactly you mean instead of guessing.

## 3. The story

1. **Sign up Sneha first** (phone), then **Arjun** (laptop). Arjun's first card is Sneha's Koregaon Park home, with every requirement ticked, including "Custom: Study room". The info "i" explains why.
2. **Arjun swipes right** on Sneha. Nothing happens yet: a live match needs both people.
3. **Sneha pulls to refresh** (close and reopen the app; the account is remembered). Her first card is Arjun's Koramangala home. **She swipes right: it's a match.** Arjun's laptop shows "New match with Sneha" within a few seconds.
4. **Chat** (Matches tab). Point out the caution banner. Type a phone number to show the AI privacy warning.
5. Type `/` to show the AI commands. Run `/draft agreement`: the AI drafts swap terms from the chat for both people.
6. Both type an agreement, e.g. "Deal, let's swap on 1 November". Run `/intent`. The banner disappears once a draft exists and the AI sees the agreement.
7. **Confirm the move.** Arjun taps Sneha's name at the top of the chat and chooses **In the process of moving**. A 6-digit code appears in **Arjun's My Profile** (valid for 5 minutes). Arjun reads it out, and Sneha enters it in the same status sheet on her phone. Both listings leave Explore; their accounts and chats stay.
8. **Share a listing** (optional, before step 3): in Sneha's My Profile tap **Share listing**. The phone's share sheet opens with a ready message and link. Open the link: the public page shows the home but no contact details, and its only action is joining NoBroker Swap. Anyone arriving through the link sees Sneha's home as their first card, and her share sheet counts views and joins. The link only works for other devices once the app is deployed on the Wi-Fi (set `PUBLIC_BASE_URL`).
9. **Swap Assistant** (top of Matches): ask "Who should I swap with?"
10. **Monetisation:** in My Profile, open **Upgrade**. Free covers homes up to ₹45,000/month. Swap Plus unlocks premium homes (shown blurred and locked in Explore). Swap Elite adds Vacation Swap (see the Vacation tab).

## 4. Reset after a rehearsal

```bash
node tools/reset_demo.mjs   # removes live demo sign-ups, their matches, chats and uploads; seeded homes stay
adb shell pm clear in.nobroker.swap
```

## 5. Public link (anyone can install the app)

```bash
tools/go_public.sh        # backend + Cloudflare tunnel + APK rebuilt with the new address; prints the public link
tools/go_public.sh stop   # takes it offline
```

- The link (and the QR code in the deck) works only while the laptop is awake, online and this script's backend and tunnel are running.
- The address changes every time the tunnel restarts. After a restart the deck's QR code and link are out of date, and phones need the freshly built APK from the new link.
- Only the download page, the APK, shared-listing pages and a health check are public. Every API call needs the signed app plus a user token; admin pages need the `ADMIN_TOKEN` password from `.env`.
