import type { Beat } from "../shared/reelTheme";

// Reel 2: "How it works at the counter" (26s).
export const REEL2_SECONDS = 26;

export const REEL2: Beat[] = [
  { start: 0, end: 3.5, vo: "Here's how Tapwell works at a busy cafe counter.", caption: "How it works *at the counter.*" },
  { start: 3.5, end: 10, vo: "First visit: they scan the counter QR and add the card to Apple Wallet in seconds.", caption: "Scan. Add. [Saved.]" },
  { start: 10, end: 15.5, vo: "Next visit, your barista scans their pass at checkout. One scan, one stamp.", caption: "One scan. [One stamp.]" },
  { start: 15.5, end: 21, vo: "On the tenth stamp, a free drink unlocks, right on their lock screen.", caption: "Rewards land on the *lock screen.*" },
  { start: 21, end: 26, vo: "No punching, no app, and no slowing down the line.", caption: "The line [keeps moving.]" },
];
