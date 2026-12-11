# Tapwell 15-second explainer (Remotion)

A 15s, 1920x1080, 30fps explainer for Tapwell. Generic shop card "Matcha & Crumb", no real brands.

## Run it

```bash
cd video
npm install
npx remotion studio          # live preview in your browser
npx remotion render TapwellExplainer out/tapwell-explainer.mp4
```

## Where things live

- `src/timing.ts`: every moment of the timeline in frames. Change a number to retime.
- `src/theme.ts`: colors, fonts, spring settings.
- `src/scenes/`: Scene 1 (hook), Scene 2 (scan & stamp), Scene 3 (payoff).
- `src/components/`: headline, paper card, QR stand, phone, Wallet pass, stamps, notification, brand lockup.

## Cafe Reels (9:16, 1080x1920)

Three vertical Reels live in `src/reels/` (`Reel1-WhatItIs`, `Reel2-HowItWorks`, `Reel3-WhyCafes`).
Each Reel's voiceover lines, captions and beat timings are in `src/reels/reelN/script.ts`.
Voiceover scripts and render commands: `reels-voiceover-scripts.md`.

```bash
npx remotion render Reel1-WhatItIs out/reel1.mp4
npx remotion render Reel2-HowItWorks out/reel2.mp4
npx remotion render Reel3-WhyCafes out/reel3.mp4
```

Add `--props='{"voiceover":"reel1.mp3","showSafeArea":false}'` once the MP3 is in `public/`.
Set `"showSafeArea": true` in Studio to see the Instagram-safe box.
