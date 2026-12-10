/**
 * What happens when a customer taps their phone on the NFC stand.
 *
 * The NFC sticker holds the link https://<your-site>/tap/<shop>.
 *  - Phone already has a card for this shop -> add a stamp, show the card.
 *  - New phone -> send them to the join page.
 */
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { addStamp, getCustomer, getShop } from "@/lib/db";
import { verifyTap } from "@/lib/nfc";

export async function GET(request: NextRequest, ctx: RouteContext<"/tap/[shop]">) {
  const { shop: slug } = await ctx.params;
  const url = (path: string) => new URL(path, request.url);

  if (!getShop(slug)) return NextResponse.redirect(url("/"));

  const check = verifyTap(request.nextUrl.searchParams);
  if (!check.ok) return NextResponse.redirect(url(`/s/${slug}?error=tap`));

  const cardId = (await cookies()).get(`card_${slug}`)?.value;
  const customer = cardId ? getCustomer(cardId) : undefined;
  if (!customer || customer.shopSlug !== slug) {
    return NextResponse.redirect(url(`/s/${slug}`));
  }

  const res = addStamp(customer.id, "tap");
  const status = res.ok ? "stamped" : res.reason;
  const extra = !res.ok && res.minutesLeft ? `&min=${res.minutesLeft}` : "";
  return NextResponse.redirect(url(`/card/${customer.id}?tap=${status}${extra}`));
}
