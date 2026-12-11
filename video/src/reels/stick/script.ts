import type { Beat } from "../shared/reelTheme";

// Reel 4: "If I were to own a matcha shop" (32s, quick pace).
// Captions build word by word across each line. *word* = gold.
export const REEL4_SECONDS = 32;

export const REEL4: Beat[] = [
  { start: 0, end: 3.2, vo: "If I were to own a matcha shop...", caption: "If I were to own a *matcha* shop..." },
  { start: 3.2, end: 5.6, vo: "paper punch cards? Gone.", caption: "Paper punch cards? *Gone.*" },
  { start: 5.6, end: 9, vo: "Customers scan one QR code at the counter,", caption: "Customers scan one *QR code* at the counter," },
  { start: 9, end: 12.8, vo: "and the card saves straight to Apple Wallet. No app.", caption: "and it saves straight to *Apple Wallet.* No app." },
  { start: 12.8, end: 16.8, vo: "Every visit, my barista scans it. One scan, one stamp.", caption: "Every visit: one scan, one *stamp.*" },
  { start: 16.8, end: 20.6, vo: "Ten stamps? Free matcha, right on their lock screen.", caption: "Ten stamps? *Free matcha* on their lock screen." },
  { start: 20.6, end: 24, vo: "And I can see exactly who keeps coming back.", caption: "And I see who keeps *coming back.*" },
  { start: 24, end: 28, vo: "That's how first-timers become regulars.", caption: "That's how first-timers become *regulars.*" },
  { start: 28, end: 32, vo: "Tapwell. Loyalty cards for cafes.", caption: "" },
];
