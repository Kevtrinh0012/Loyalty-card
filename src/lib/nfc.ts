/**
 * NFC tap checking (placeholder for now).
 *
 * Problem: a plain NFC sticker always opens the same link. Someone could save
 * that link at home and "tap" from their couch to farm stamps.
 *
 * Fix for later: NTAG 424 DNA stickers. They add a new one-time code to the
 * link on every tap (called "SUN", Secure Unique NFC): e.g.
 *   /tap/lotus-nails?picc_data=...&cmac=...
 * The server checks that code with the sticker's secret key, and refuses a
 * code it has seen before. A saved link then stops working.
 *
 * Until we have those stickers, every tap is accepted and the cooldown in
 * db.addStamp (one stamp per few hours) is the only guard.
 */
export type TapCheck = { ok: true } | { ok: false; reason: string };

export function verifyTap(params: URLSearchParams): TapCheck {
  const piccData = params.get("picc_data");
  const cmac = params.get("cmac");
  if (!piccData || !cmac) {
    // Plain sticker or QR: allowed in the demo.
    return { ok: true };
  }
  // TODO: decrypt picc_data with the tag's key (AES-128), read UID + counter,
  // check the CMAC, and reject a counter that is not higher than the last one.
  return { ok: true };
}
