import type { Beat } from "../shared/reelTheme";

// Reel 3: "Why cafes use it" (25s).
export const REEL3_SECONDS = 25;

export const REEL3: Beat[] = [
  { start: 0, end: 4, vo: "Someone tries your iced matcha for the first time. How do you get them back?", caption: "First visit. *Will they come back?*" },
  { start: 4, end: 10, vo: "With Tapwell, that first visit starts a stamp card in Apple Wallet. A reason to return.", caption: "Visit one starts a [reason to return.]" },
  { start: 10, end: 15.5, vo: "Your card lives on their phone, with updates right on the lock screen. Hard to forget you.", caption: "Stay on their [lock screen.]" },
  { start: 15.5, end: 20.5, vo: "No lost paper cards. No asking anyone to download another app.", caption: "No lost cards. *No extra app.*" },
  { start: 20.5, end: 25, vo: "Turn first-timers into regulars. That's Tapwell.", caption: "First-timers into [regulars.]" },
];
