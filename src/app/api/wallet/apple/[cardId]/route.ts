/**
 * Will return a signed Apple Wallet pass once an Apple Developer account is set up.
 * For now: ?preview=1 shows the pass content as JSON, otherwise it explains why
 * it is not available.
 */
import type { NextRequest } from "next/server";
import { getCustomer, getShop } from "@/lib/db";
import { applePassJson } from "@/lib/wallet/apple";

export async function GET(request: NextRequest, ctx: RouteContext<"/api/wallet/apple/[cardId]">) {
  const { cardId } = await ctx.params;
  const customer = getCustomer(cardId);
  const shop = customer && getShop(customer.shopSlug);
  if (!customer || !shop) return Response.json({ error: "Card not found" }, { status: 404 });

  if (request.nextUrl.searchParams.get("preview")) {
    return Response.json(applePassJson(shop, customer, request.nextUrl.origin));
  }
  return Response.json(
    {
      error: "Apple Wallet is not switched on yet",
      why: "Signing a .pkpass needs an Apple Developer account ($99/yr) and a Pass Type ID certificate.",
      preview: `${request.nextUrl.pathname}?preview=1`,
    },
    { status: 501 },
  );
}
