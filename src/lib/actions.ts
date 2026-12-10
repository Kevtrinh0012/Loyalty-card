"use server";
/**
 * Server actions: the things that change data when a button is pressed.
 * They run on the server, never in the customer's browser.
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addStamp, createCustomer, findByMemberCode, getCustomer, getShop, redeemReward, resetData } from "./db";
import { isSignedIn, signIn, signOut } from "./auth";
import { getLang } from "./i18n";

const YEAR = 60 * 60 * 24 * 365;

export async function setLanguage(lang: "en" | "vi") {
  (await cookies()).set("lang", lang, { maxAge: YEAR, path: "/", sameSite: "lax" });
  revalidatePath("/", "layout");
}

export async function joinShop(shopSlug: string, formData: FormData) {
  const shop = getShop(shopSlug);
  if (!shop) redirect("/");

  const name = String(formData.get("name") ?? "").trim().slice(0, 40);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 20);
  if (!name || phone.replace(/\D/g, "").length < 7) redirect(`/s/${shopSlug}?error=1`);

  const customer = createCustomer({
    shopSlug,
    name,
    phone,
    smsOptIn: formData.get("sms") === "on",
    lang: await getLang(),
  });

  // Remember this phone's card, so tapping the stand later adds a stamp.
  (await cookies()).set(`card_${shopSlug}`, customer.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: YEAR,
    path: "/",
  });
  redirect(`/card/${customer.id}?welcome=1`);
}

// ---------- staff ----------

export async function staffSignIn(shopSlug: string, formData: FormData) {
  const ok = await signIn("staff", shopSlug, String(formData.get("pin") ?? ""));
  redirect(ok ? `/staff/${shopSlug}` : `/staff/${shopSlug}?error=pin`);
}

export async function staffSignOut(shopSlug: string) {
  await signOut("staff", shopSlug);
  redirect(`/staff/${shopSlug}`);
}

async function requireStaff(shopSlug: string) {
  if (!(await isSignedIn("staff", shopSlug))) redirect(`/staff/${shopSlug}`);
}

/** Staff typed a member code or scanned a QR. */
export async function staffLookup(shopSlug: string, formData: FormData) {
  await requireStaff(shopSlug);
  const raw = String(formData.get("code") ?? "").trim();

  // The QR on the card holds "lc:<card id>". A typed code is the 6-letter member code.
  let customer = raw.startsWith("lc:") ? getCustomer(raw.slice(3)) : findByMemberCode(shopSlug, raw);
  if (customer && customer.shopSlug !== shopSlug) customer = undefined;

  redirect(customer ? `/staff/${shopSlug}/c/${customer.id}` : `/staff/${shopSlug}?error=notfound`);
}

export async function staffAddStamp(shopSlug: string, customerId: string) {
  await requireStaff(shopSlug);
  const res = addStamp(customerId, "staff");
  redirect(`/staff/${shopSlug}/c/${customerId}?done=${res.ok ? "stamp" : res.reason}`);
}

export async function staffRedeem(shopSlug: string, customerId: string) {
  await requireStaff(shopSlug);
  const res = redeemReward(customerId);
  redirect(`/staff/${shopSlug}/c/${customerId}?done=${res.ok ? "redeem" : res.reason}`);
}

// ---------- owner ----------

export async function ownerSignIn(shopSlug: string, formData: FormData) {
  const ok = await signIn("owner", shopSlug, String(formData.get("pin") ?? ""));
  redirect(ok ? `/owner/${shopSlug}` : `/owner/${shopSlug}?error=pin`);
}

export async function ownerSignOut(shopSlug: string) {
  await signOut("owner", shopSlug);
  redirect(`/owner/${shopSlug}`);
}

// ---------- demo ----------

export async function resetDemo() {
  resetData();
  const jar = await cookies();
  for (const c of jar.getAll()) if (c.name.startsWith("card_")) jar.delete(c.name);
  redirect("/?reset=1");
}
