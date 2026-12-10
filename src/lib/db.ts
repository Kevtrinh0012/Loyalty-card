/**
 * Demo database.
 *
 * For the demo, everything is saved in one JSON file so the app runs with no
 * accounts or passwords. Later this file is the only one that has to change to
 * use a real database (Supabase): see supabase/schema.sql.
 *
 * Where the file lives:
 *  - on your computer: .data/db.json in the project folder
 *  - on Vercel: /tmp/db.json (Vercel wipes it now and then, so the demo
 *    resets itself to the seed data; fine for showing shops, not for real use)
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { buildSeedData } from "./seed-data";

export type Shop = {
  slug: string;
  name: string;
  niche: string;
  color: string;
  stampsNeeded: number;
  welcomeStamps: number;
  rewardEn: string;
  rewardVi: string;
  staffPin: string;
  ownerPin: string;
  tapCooldownMinutes: number;
};

export type Customer = {
  id: string; // secret, random: it is the key to the card page
  shopSlug: string;
  name: string;
  phone: string;
  smsOptIn: boolean;
  lang: "en" | "vi";
  memberCode: string; // short code staff can type if the camera fails
  stamps: number;
  rewardsRedeemed: number;
  joinedAt: string;
  lastStampAt: string | null;
};

export type EventType = "join" | "stamp" | "redeem";
export type EventSource = "tap" | "staff" | "join";

export type LoyaltyEvent = {
  id: string;
  shopSlug: string;
  customerId: string;
  type: EventType;
  source: EventSource;
  at: string;
};

export type Data = {
  shops: Shop[];
  customers: Customer[];
  events: LoyaltyEvent[];
};

function dataFile(): string {
  if (process.env.DATA_DIR) return path.join(process.env.DATA_DIR, "db.json");
  if (process.env.VERCEL) return "/tmp/db.json";
  return path.join(process.cwd(), ".data", "db.json");
}

export function readData(): Data {
  const file = dataFile();
  if (!fs.existsSync(file)) {
    const seeded = buildSeedData();
    writeData(seeded);
    return seeded;
  }
  return JSON.parse(fs.readFileSync(file, "utf8")) as Data;
}

export function writeData(data: Data): void {
  const file = dataFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file);
}

export function resetData(): void {
  writeData(buildSeedData());
}

export function newId(bytes = 12): string {
  return crypto.randomBytes(bytes).toString("base64url");
}

// Letters and numbers that are hard to mix up (no 0/O, 1/I/L).
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newMemberCode(taken: Set<string>): string {
  for (;;) {
    let code = "";
    for (let i = 0; i < 6; i++) code += CODE_CHARS[crypto.randomInt(CODE_CHARS.length)];
    if (!taken.has(code)) return code;
  }
}

export function getShop(slug: string): Shop | undefined {
  return readData().shops.find((s) => s.slug === slug);
}

export function getCustomer(id: string): Customer | undefined {
  return readData().customers.find((c) => c.id === id);
}

export function findByMemberCode(shopSlug: string, code: string): Customer | undefined {
  const clean = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  return readData().customers.find((c) => c.shopSlug === shopSlug && c.memberCode === clean);
}

export function createCustomer(input: {
  shopSlug: string;
  name: string;
  phone: string;
  smsOptIn: boolean;
  lang: "en" | "vi";
}): Customer {
  const data = readData();
  const shop = data.shops.find((s) => s.slug === input.shopSlug);
  if (!shop) throw new Error("Shop not found");

  // Same phone at the same shop = same person: give back their card.
  const phoneDigits = input.phone.replace(/\D/g, "");
  const existing = data.customers.find(
    (c) => c.shopSlug === shop.slug && c.phone.replace(/\D/g, "") === phoneDigits,
  );
  if (existing) return existing;

  const now = new Date().toISOString();
  const customer: Customer = {
    id: newId(),
    shopSlug: shop.slug,
    name: input.name,
    phone: input.phone,
    smsOptIn: input.smsOptIn,
    lang: input.lang,
    memberCode: newMemberCode(new Set(data.customers.map((c) => c.memberCode))),
    stamps: shop.welcomeStamps,
    rewardsRedeemed: 0,
    joinedAt: now,
    lastStampAt: shop.welcomeStamps > 0 ? now : null,
  };
  data.customers.push(customer);
  data.events.push({ id: newId(8), shopSlug: shop.slug, customerId: customer.id, type: "join", source: "join", at: now });
  writeData(data);
  return customer;
}

export type StampResult =
  | { ok: true; customer: Customer }
  | { ok: false; reason: "cooldown" | "full" | "not_found"; customer?: Customer; minutesLeft?: number };

export function addStamp(customerId: string, source: EventSource): StampResult {
  const data = readData();
  const customer = data.customers.find((c) => c.id === customerId);
  if (!customer) return { ok: false, reason: "not_found" };
  const shop = data.shops.find((s) => s.slug === customer.shopSlug)!;

  if (customer.stamps >= shop.stampsNeeded) return { ok: false, reason: "full", customer };

  // Self-serve taps can only add one stamp per cooldown window.
  // Staff can always add a stamp (they can see the customer paid).
  if (source === "tap" && customer.lastStampAt) {
    const minutesSince = (Date.now() - new Date(customer.lastStampAt).getTime()) / 60000;
    if (minutesSince < shop.tapCooldownMinutes) {
      return { ok: false, reason: "cooldown", customer, minutesLeft: Math.ceil(shop.tapCooldownMinutes - minutesSince) };
    }
  }

  const now = new Date().toISOString();
  customer.stamps += 1;
  customer.lastStampAt = now;
  data.events.push({ id: newId(8), shopSlug: shop.slug, customerId, type: "stamp", source, at: now });
  writeData(data);
  return { ok: true, customer };
}

export function redeemReward(customerId: string): StampResult {
  const data = readData();
  const customer = data.customers.find((c) => c.id === customerId);
  if (!customer) return { ok: false, reason: "not_found" };
  const shop = data.shops.find((s) => s.slug === customer.shopSlug)!;
  if (customer.stamps < shop.stampsNeeded) return { ok: false, reason: "full", customer };

  customer.stamps = 0;
  customer.rewardsRedeemed += 1;
  data.events.push({ id: newId(8), shopSlug: shop.slug, customerId, type: "redeem", source: "staff", at: new Date().toISOString() });
  writeData(data);
  return { ok: true, customer };
}

export type ShopStats = {
  members: number;
  newMembers7d: number;
  stamps7d: number;
  stamps30d: number;
  redeemed30d: number;
  rewardsReady: number;
  returningPct: number; // members with 2+ visits
  tapShare: number; // % of stamps from tap vs staff, last 30 days
  perDay: { day: string; stamps: number; joins: number }[]; // last 14 days
  recent: (LoyaltyEvent & { customerName: string })[];
};

export function getShopStats(shopSlug: string): ShopStats {
  const data = readData();
  const shop = data.shops.find((s) => s.slug === shopSlug)!;
  const customers = data.customers.filter((c) => c.shopSlug === shopSlug);
  const events = data.events.filter((e) => e.shopSlug === shopSlug);
  const now = Date.now();
  const within = (e: LoyaltyEvent, days: number) => now - new Date(e.at).getTime() <= days * 86400000;

  const stamps30 = events.filter((e) => e.type === "stamp" && within(e, 30));
  const visitsByCustomer = new Map<string, number>();
  for (const e of events) {
    if (e.type === "stamp" || e.type === "join") {
      visitsByCustomer.set(e.customerId, (visitsByCustomer.get(e.customerId) ?? 0) + 1);
    }
  }
  const returning = customers.filter((c) => (visitsByCustomer.get(c.id) ?? 0) >= 2).length;

  const perDay: ShopStats["perDay"] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now - i * 86400000);
    const key = d.toISOString().slice(0, 10);
    perDay.push({
      day: key,
      stamps: events.filter((e) => e.type === "stamp" && e.at.slice(0, 10) === key).length,
      joins: events.filter((e) => e.type === "join" && e.at.slice(0, 10) === key).length,
    });
  }

  const names = new Map(customers.map((c) => [c.id, c.name]));
  const recent = [...events]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 12)
    .map((e) => ({ ...e, customerName: names.get(e.customerId) ?? "?" }));

  return {
    members: customers.length,
    newMembers7d: events.filter((e) => e.type === "join" && within(e, 7)).length,
    stamps7d: events.filter((e) => e.type === "stamp" && within(e, 7)).length,
    stamps30d: stamps30.length,
    redeemed30d: events.filter((e) => e.type === "redeem" && within(e, 30)).length,
    rewardsReady: customers.filter((c) => c.stamps >= shop.stampsNeeded).length,
    returningPct: customers.length ? Math.round((returning / customers.length) * 100) : 0,
    tapShare: stamps30.length ? Math.round((stamps30.filter((e) => e.source === "tap").length / stamps30.length) * 100) : 0,
    perDay,
    recent,
  };
}
