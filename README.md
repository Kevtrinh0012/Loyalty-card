# StampKey (placeholder name) – loyalty card demo

A digital stamp card for local shops. A customer taps their phone on a stand
at the counter (or scans a QR code), joins in a few seconds, and collects
stamps toward a reward. Staff give rewards from a phone or tablet. The owner
sees simple numbers: who joined, who came back.

**This is a demo.** The data is made up, logins are simple PINs, and the card
lives on a web page instead of Apple/Google Wallet. It is for showing shops
and for learning, not for real customers yet.

English and Vietnamese: tap the 🌐 button at the top of any screen.

## What's inside

| Screen | Address | Who uses it |
|---|---|---|
| Demo home | `/` | You, to jump to each screen |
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

Reset the demo data any time with the "Reset demo data" button on the home
page, or:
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
  page.tsx          demo home
  s/[shop]/         join page
  tap/[shop]/       NFC tap handler
  card/[cardId]/    customer's stamp card
  staff/[shop]/     staff screen (+ c/[cardId] for one customer)
  owner/[shop]/     owner dashboard
  api/wallet/apple/ Apple Wallet pass (placeholder)
src/lib/
  db.ts             saving and reading data (JSON file for now)
  seed-data.ts      the made-up demo shops and customers
  i18n.ts           every word on screen in English + Vietnamese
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
