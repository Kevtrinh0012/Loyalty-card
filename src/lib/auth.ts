/**
 * Very simple PIN login for staff and owners (demo level).
 * After the right PIN is typed, the browser keeps a signed cookie for 12 hours.
 * Before real shops use this, switch to proper accounts (Supabase Auth).
 */
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getShop } from "./db";

type Role = "staff" | "owner";
const SECRET = process.env.SESSION_SECRET || "demo-only-secret-change-me";

function token(role: Role, shopSlug: string, pin: string): string {
  return crypto.createHmac("sha256", SECRET).update(`${role}:${shopSlug}:${pin}`).digest("base64url");
}

export function cookieName(role: Role, shopSlug: string) {
  return `${role}_${shopSlug}`;
}

export async function isSignedIn(role: Role, shopSlug: string): Promise<boolean> {
  const shop = getShop(shopSlug);
  if (!shop) return false;
  const pin = role === "staff" ? shop.staffPin : shop.ownerPin;
  const value = (await cookies()).get(cookieName(role, shopSlug))?.value;
  if (!value) return false;
  const expected = token(role, shopSlug, pin);
  return value.length === expected.length && crypto.timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}

/** Returns true and sets the cookie if the PIN is right. */
export async function signIn(role: Role, shopSlug: string, typedPin: string): Promise<boolean> {
  const shop = getShop(shopSlug);
  if (!shop) return false;
  const pin = role === "staff" ? shop.staffPin : shop.ownerPin;
  // An owner PIN also opens the staff screen.
  const ok = typedPin === pin || (role === "staff" && typedPin === shop.ownerPin);
  if (!ok) return false;
  (await cookies()).set(cookieName(role, shopSlug), token(role, shopSlug, pin), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 12,
    path: "/",
  });
  return true;
}

export async function signOut(role: Role, shopSlug: string) {
  (await cookies()).delete(cookieName(role, shopSlug));
}
