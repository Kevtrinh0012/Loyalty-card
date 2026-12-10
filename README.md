# Tapwell – NFC + Apple Wallet loyalty (prototype)

Tapwell is a tap-to-join, tap-to-stamp loyalty card for local cafes and shops.
A guest taps their iPhone on a countertop NFC stand to add a punch card to
Apple Wallet (no app), taps again at checkout to collect stamps, and gets a
lock-screen reminder when they walk past the shop later.

**This is a prototype with made-up data.** "Tapwell" is a working name.

## The interactive prototype (`/`)

The home page is one React app with a floating switcher at the top:

1. **Website**: the Tapwell marketing site (hero phone, floating moments,
   "Tap. Stamp. Return." steps, pricing, FAQ).
2. **Merchant**: the dashboard for a sample cafe, *Matcha & Crumb*: KPIs,
   customer lifecycle board, locations, search, sort, filters, Issue Pass.
3. **Customer**: an iPhone simulator for the regular *Maya Chen* (7/8 stamps):
   simulate an NFC tap, unlock and redeem the reward, simulate walking past
   the cafe to get a lock-screen banner, tap the banner to open the pass.

The three views share one state: a tap in the simulator updates the
dashboard's taps chart, revenue and Maya's card; "Trigger Geofence Nudge" on
Maya's dark card in the dashboard jumps to her lock screen with the alert.
The refresh button on the switcher resets everything. Nothing is saved on a
server. Code: `src/prototype/`.

## Working flows (`/flows`)

The earlier working demo is still here for testing with a real phone and NFC
sticker: join page, tap link, staff screen and owner page.

## What's inside

| Screen | Address | Who uses it |
|---|---|---|
| Prototype | `/` | You, to show shops the product |
| Flows home | `/flows` | You, to jump to each working screen |
| Join page | `/s/lotus-nails` | Customer, from the QR poster |
| NFC tap | `/tap/lotus-nails` | The link written on the NFC sticker. New phone → join page. Member → adds a stamp |
| Stamp card | `/card/<card id>` | Customer. Shows stamps, a QR code and a member code |
| Staff screen | `/staff/lotus-nails` | Staff. PIN **1234**. Scan the customer's QR or type the member code, then add a stamp or give the reward |
| Owner dashboard | `/owner/lotus-nails` | Owner. PIN **9999**. Members, visits, rewards, people who came back, and the shop's links/QR |

There are two pretend shops: `lotus-nails` (nail salon, 8 stamps) and
`boba-corner` (boba shop, 10 stamps). Member code **DEMO88** (Lotus) or
**DEMO10** (Boba) has a reward ready, so you can try giving one.

To stop people farming stamps, a tap only adds one stamp every few minutes
(2 minutes in the demo; a real shop would use a few hours). Staff can always
add a stamp.

## Run it on your computer

You need **Node.js 20 or newer**. Get it from <https://nodejs.org> (pick "LTS").

1. Open a terminal in this folder.
2. Install the parts the app needs (once):
   ```
   npm install
   ```
3. Start it:
   ```
   npm run dev
   ```
4. Open <http://localhost:3000> in your browser.

To try it on your phone, your phone and computer must be on the same Wi‑Fi.
Find your computer's local address (like `192.168.1.20`) and open
`http://192.168.1.20:3000` on the phone. The camera scanner on the staff
screen only works on `https://` or `localhost`, so test scanning after you
deploy (below), or type the member code instead.

Reset the demo data any time with the "Reset demo data" button on the flows
page (`/flows`), or:
```
npm run seed
```

## Put it online for free (Vercel)

1. Make a free account at <https://vercel.com> and sign in with GitHub.
2. Click **Add New → Project**, pick the `loyalty-card` repository, click **Deploy**.
3. In a minute you get a link like `https://loyalty-card-xyz.vercel.app`. Open it on your phone.

Every time new code is merged into `main`, Vercel updates the site by itself.

Note: on Vercel the demo data is kept in a temporary file, so it goes back to
the seed data now and then. That's fine for a demo. Real shops need a real
database (next steps).

Optional settings (Vercel → Project → Settings → Environment Variables):
- `SESSION_SECRET`: any long random text. Makes the PIN login cookies safer.
- `TIME_ZONE`: time zone for the owner dashboard, default `America/Los_Angeles`.

## Try an NFC tap for real

Any cheap NFC sticker (NTAG213/215) works for the demo. Use a free app like
"NFC Tools" to write a **URL record** with your tap link, e.g.
`https://loyalty-card-xyz.vercel.app/tap/lotus-nails`. Tap it with a phone:
the first time it opens the join page, after that it adds a stamp.

## How the code is laid out

```
src/app/            the screens (each folder is a web address)
  page.tsx          the interactive prototype (see src/prototype/)
  flows/            home for the working flows below
  s/[shop]/         join page
  tap/[shop]/       NFC tap handler
  card/[cardId]/    customer's stamp card
  staff/[shop]/     staff screen (+ c/[cardId] for one customer)
  owner/[shop]/     owner dashboard
  api/wallet/apple/ Apple Wallet pass (placeholder)
src/prototype/      the 3-view prototype: store.tsx (shared state), Marketing,
                    Dashboard, Customer, phone.tsx (iPhone, pass, lock screen)
src/lib/
  db.ts             saving and reading data (JSON file for now)
  seed-data.ts      the made-up demo shops and customers
  i18n.ts           every word on the working-flow screens
  actions.ts        what each button does
  auth.ts           PIN login
  nfc.ts            NFC tap checking (placeholder for NTAG 424 DNA)
  wallet/apple.ts   Apple Wallet pass content
  config.ts         brand name (change it here once you pick one)
supabase/schema.sql database tables for later
```

## Next steps (not done yet)

1. **Real database**: move from the JSON file to Supabase (free tier). The
   tables are already written in `supabase/schema.sql`; only `src/lib/db.ts`
   needs to change.
2. **Real logins** for owners (Supabase Auth) instead of shared PINs.
3. **Apple Wallet**: needs an Apple Developer account ($99/year). Then sign
   the pass with `passkit-generator`. The pass design is ready in
   `src/lib/wallet/apple.ts`; preview it at `/api/wallet/apple/<card id>?preview=1`.
4. **Google Wallet**: free, but Google must approve the account first.
5. **Anti-cheat NFC**: NTAG 424 DNA stickers put a one-time code in every
   tap, so a saved link can't be reused. See `src/lib/nfc.ts`.
6. **Texts** (comeback reminders): needs Twilio and US carrier (10DLC)
   registration. The join form already asks for consent.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Run on your computer with live reload |
| `npm run build` then `npm start` | Run the fast production version |
| `npm run seed` | Reset the demo data |
| `npm run lint` / `npm run typecheck` | Check the code for mistakes |
