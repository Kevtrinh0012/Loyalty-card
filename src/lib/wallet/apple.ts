/**
 * Apple Wallet pass (not switched on yet).
 *
 * To put a card in Apple Wallet, the server must make a ".pkpass" file and
 * sign it with a certificate from Apple. That needs:
 *   1. An Apple Developer account ($99/year)
 *   2. A "Pass Type ID" and its certificate (made in the Apple developer site)
 *   3. A library such as `passkit-generator` to build and sign the file
 *   4. A web service so the pass updates when a stamp is added
 *
 * Until then, this file builds the pass content (pass.json) so the design is
 * ready, and /api/wallet/apple/<card id> shows it as a preview.
 */
import type { Customer, Shop } from "../db";
import { BRAND_NAME } from "../config";

export function applePassJson(shop: Shop, customer: Customer, baseUrl: string) {
  return {
    formatVersion: 1,
    passTypeIdentifier: process.env.APPLE_PASS_TYPE_ID ?? "pass.com.example.loyalty",
    teamIdentifier: process.env.APPLE_TEAM_ID ?? "TEAMID1234",
    serialNumber: customer.id,
    organizationName: shop.name,
    description: `${shop.name} rewards card`,
    logoText: shop.name,
    backgroundColor: shop.color,
    foregroundColor: "#ffffff",
    labelColor: "#ffffffcc",
    storeCard: {
      primaryFields: [{ key: "stamps", label: "STAMPS", value: `${customer.stamps} / ${shop.stampsNeeded}` }],
      secondaryFields: [{ key: "reward", label: "REWARD", value: shop.rewardEn }],
      auxiliaryFields: [{ key: "name", label: "MEMBER", value: customer.name }],
      backFields: [
        { key: "code", label: "Member code", value: customer.memberCode },
        { key: "by", label: "Powered by", value: BRAND_NAME },
      ],
    },
    barcodes: [{ format: "PKBarcodeFormatQR", message: `lc:${customer.id}`, messageEncoding: "iso-8859-1", altText: customer.memberCode }],
    // Lets the pass update itself when stamps change (needs the web service).
    webServiceURL: `${baseUrl}/api/wallet/apple`,
    authenticationToken: "set-per-pass-when-signing-is-enabled",
    // Up to 10 shop locations; the iPhone may show the card on the lock screen nearby.
    locations: [] as { latitude: number; longitude: number; relevantText: string }[],
  };
}
