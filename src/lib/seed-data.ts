/**
 * Made-up demo data: two pretend shops with customers and a month of visits.
 * Every name here is fake. Run `npm run seed` to reset the demo to this.
 */
import crypto from "node:crypto";
import type { Customer, Data, LoyaltyEvent, Shop } from "./db";

const SHOPS: Shop[] = [
  {
    slug: "lotus-nails",
    name: "Lotus Nail Spa (demo)",
    niche: "nail salon",
    color: "#b5476b",
    stampsNeeded: 8,
    welcomeStamps: 1,
    rewardEn: "$10 off any service",
    rewardVi: "Giảm $10 cho mọi dịch vụ",
    staffPin: "1234",
    ownerPin: "9999",
    tapCooldownMinutes: 2, // short for the demo; a real shop would use ~4 hours
  },
  {
    slug: "boba-corner",
    name: "Boba Corner (demo)",
    niche: "boba / coffee",
    color: "#2f7d6d",
    stampsNeeded: 10,
    welcomeStamps: 1,
    rewardEn: "1 free drink",
    rewardVi: "1 ly nước miễn phí",
    staffPin: "1234",
    ownerPin: "9999",
    tapCooldownMinutes: 2,
  },
];

const FIRST = ["Anna", "Bao", "Chloe", "Duc", "Emily", "Hanh", "Jasmine", "Khoa", "Linh", "Maria", "Minh", "Nina", "Olivia", "Phuong", "Quynh", "Sara", "Thao", "Tuan", "Vy", "Yen", "Grace", "Hoa", "Kim", "Lan"];
const LAST = ["N.", "T.", "L.", "P.", "H.", "V.", "D.", "B."];

// Small seeded random so the demo looks the same every reset.
function makeRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function buildSeedData(): Data {
  const rand = makeRandom(42);
  const customers: Customer[] = [];
  const events: LoyaltyEvent[] = [];
  const now = Date.now();
  const id = (n = 12) => crypto.randomBytes(n).toString("base64url");
  const codeChars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const codes = new Set<string>();
  const code = () => {
    for (;;) {
      let c = "";
      for (let i = 0; i < 6; i++) c += codeChars[Math.floor(rand() * codeChars.length)];
      if (!codes.has(c)) {
        codes.add(c);
        return c;
      }
    }
  };

  for (const shop of SHOPS) {
    const count = shop.slug === "lotus-nails" ? 34 : 27;
    for (let i = 0; i < count; i++) {
      const joinedDaysAgo = Math.floor(rand() * 30);
      const joinedAt = now - joinedDaysAgo * 86400000 - Math.floor(rand() * 8) * 3600000;
      const cid = id();
      const c: Customer = {
        id: cid,
        shopSlug: shop.slug,
        name: `${FIRST[Math.floor(rand() * FIRST.length)]} ${LAST[Math.floor(rand() * LAST.length)]}`,
        phone: `(555) 01${String(Math.floor(rand() * 100)).padStart(2, "0")}-${String(1000 + i)}`,
        smsOptIn: rand() > 0.35,
        lang: rand() > 0.5 ? "vi" : "en",
        memberCode: code(),
        stamps: shop.welcomeStamps,
        rewardsRedeemed: 0,
        joinedAt: new Date(joinedAt).toISOString(),
        lastStampAt: new Date(joinedAt).toISOString(),
      };
      events.push({ id: id(8), shopSlug: shop.slug, customerId: cid, type: "join", source: "join", at: c.joinedAt });

      // Some come back, some don't: like real life.
      const visits = rand() < 0.3 ? 0 : Math.floor(rand() * (shop.stampsNeeded + 3));
      let t = joinedAt;
      for (let v = 0; v < visits; v++) {
        t += (1 + rand() * 5) * 86400000;
        if (t > now) break;
        const at = new Date(t).toISOString();
        if (c.stamps >= shop.stampsNeeded) {
          c.stamps = 0;
          c.rewardsRedeemed += 1;
          events.push({ id: id(8), shopSlug: shop.slug, customerId: cid, type: "redeem", source: "staff", at });
        }
        c.stamps += 1;
        c.lastStampAt = at;
        events.push({ id: id(8), shopSlug: shop.slug, customerId: cid, type: "stamp", source: rand() > 0.3 ? "tap" : "staff", at });
      }
      customers.push(c);
    }
  }

  // A known customer at each shop with a reward ready, so the redeem flow is easy to try.
  for (const shop of SHOPS) {
    const cid = `demo-${shop.slug}`;
    const at = new Date(now - 86400000).toISOString();
    customers.push({
      id: cid,
      shopSlug: shop.slug,
      name: "Demo Customer",
      phone: "(555) 010-0000",
      smsOptIn: true,
      lang: "en",
      memberCode: shop.slug === "lotus-nails" ? "DEMO88" : "DEMO10",
      stamps: shop.stampsNeeded,
      rewardsRedeemed: 1,
      joinedAt: new Date(now - 20 * 86400000).toISOString(),
      lastStampAt: at,
    });
    events.push({ id: id(8), shopSlug: shop.slug, customerId: cid, type: "join", source: "join", at: new Date(now - 20 * 86400000).toISOString() });
  }

  events.sort((a, b) => a.at.localeCompare(b.at));
  return { shops: SHOPS.map((s) => ({ ...s })), customers, events };
}
