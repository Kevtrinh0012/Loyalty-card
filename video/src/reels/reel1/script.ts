import type { Beat } from "../shared/reelTheme";

// Reel 1: "What Tapwell is" (24s). vo = voiceover line, caption = on-screen text.
export const REEL1_SECONDS = 24;

export const REEL1: Beat[] = [
  { start: 0, end: 4, vo: "Meet Jess. Iced latte at Matcha & Crumb, every single morning.", caption: "Every morning. *Iced latte.*" },
  { start: 4, end: 8.5, vo: "But her paper punch card? Forgotten in a coat pocket, then through the wash.", caption: "Paper cards get [washed.]" },
  { start: 8.5, end: 13.5, vo: "Tapwell turns that punch card into an Apple Wallet pass. No app to download.", caption: "Now it's in [Apple Wallet.]" },
  { start: 13.5, end: 18, vo: "One scan at the counter, and her stamps live right on her phone.", caption: "One scan. *Stamps saved.*" },
  { start: 18, end: 24, vo: "For the cafe: no more printing cards, and regulars who keep coming back. That's Tapwell.", caption: "Less paper. [More regulars.]" },
];
