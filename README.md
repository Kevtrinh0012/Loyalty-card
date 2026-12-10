# Tapwell – QR + Apple Wallet loyalty (prototype)

Tapwell is a scan-to-join, scan-to-stamp loyalty card for local cafes and shops.
A guest scans the QR code on a countertop stand to add a punch card to Apple
Wallet (no app to download). At checkout, staff scan the QR code on the pass
to add a stamp, and the pass updates on the guest's phone.

**This is a prototype with made-up data.** "Tapwell" is a working name.

## The interactive prototype (`/`)

The home page is one React app with a floating switcher at the top:

1. **Website**: marketing site with "Get Started" leading to a Plans page,
   a demo checkout step (no card is charged), and a 4-column footer.
2. **Merchant**: the dashboard for a sample cafe, *Matcha & Crumb*: QR scans,
   repeat customers, passes in Apple Wallet, estimated repeat revenue, a
   "How we track this" panel, and the customer board.
3. **Customer**: the native Apple Wallet screen with the Matcha & Crumb pass.
   "Simulate Checkout QR Scan" adds a stamp; at 8/8 the reward unlocks and
   "Redeem Reward" resets the card. "•••" opens the pass details.

The views share one in-browser state: a scan updates the dashboard. The
refresh button on the switcher resets everything. Code: `src/prototype/`.

### What can really be tracked with an Apple Wallet pass (no app)

- **Stamps and repeat visits**: each pass has its own serial number, which is
  what its QR code holds. Each checkout scan is logged against it. The guest is
  anonymous unless they type a name or email before adding the pass.
- **Passes in Wallet**: the iPhone calls our web service to register a pass
  when it's added and to unregister it when it's removed (or when the guest
  turns off automatic updates), so we can keep a near-exact live count.
  Apple shares no data on when a pass is opened.
- **Revenue**: with QR only, it's an estimate (repeat visits × average ticket).
  Exact spend needs a POS connection that links the scan to the sale.

## Working flows (`/flows`)

The earlier working demo, for testing with a real phone: QR join page,
staff screen that scans the customer's card, and owner page.

## What's inside

| Screen | Address | Who uses it |
|---|---|---|
| Prototype | `/` | You, to show shops the product |
| Flows home | `/flows` | You, to jump to each working screen |
| Join page | `/s/lotus-nails` | Customer, from the QR poster |
| Stamp card | `/card/<card id>` | Customer. Shows stamps, a QR code and a member code |
| Staff screen | `/staff/lotus-nails` | Staff. PIN **1234**. Scan the customer's QR or type the member code, then add a stamp or give the reward |
| Owner dashboard | `/owner/lotus-nails` | Owner. PIN **9999**. Members, visits, rewards, people who came back, and the shop's links/QR |

There are two pretend shops: `lotus-nails` (nail salon, 8 stamps) and
`boba-corner` (boba shop, 10 stamps). Member code **DEMO88** (Lotus) or
**DEMO10** (Boba) has a reward ready, so you can try giving one.

Stamps are only added by staff scanning the customer's card, so there is no
self-serve way to farm stamps.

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

## How the code is laid out

```
src/app/            the screens (each folder is a web address)
  page.tsx          the interactive prototype (see src/prototype/)
  flows/            home for the working flows below
  s/[shop]/         join page
  card/[cardId]/    customer's stamp card
  staff/[shop]/     staff screen (+ c/[cardId] for one customer)
  owner/[shop]/     owner dashboard
  api/wallet/apple/ Apple Wallet pass (placeholder)
src/prototype/      the prototype: store.tsx (shared state), Marketing, Plans,
                    Dashboard, Customer, site.tsx (nav, footer, plans), phone.tsx
src/lib/
  db.ts             saving and reading data (JSON file for now)
  seed-data.ts      the made-up demo shops and customers
  i18n.ts           every word on the working-flow screens
  actions.ts        what each button does
  auth.ts           PIN login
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
5. **Texts** (comeback reminders): needs Twilio and US carrier (10DLC)
   registration. The join form already asks for consent.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Run on your computer with live reload |
| `npm run build` then `npm start` | Run the fast production version |
| `npm run seed` | Reset the demo data |
| `npm run lint` / `npm run typecheck` | Check the code for mistakes |
