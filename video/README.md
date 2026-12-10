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
