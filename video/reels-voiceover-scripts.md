# Tapwell cafe Reels: voiceover scripts

Paste each script into ElevenLabs (or similar) as one block. Aim for a warm, unhurried, conversational voice.
Timings show where each line lands on screen. If your audio runs a bit long or short, the times live in
`src/reels/reelN/script.ts` and can be nudged.

## Reel 1: What Tapwell is (24s, 65 words)

> Meet Jess. Iced latte at Matcha & Crumb, every single morning. But her paper punch card? Forgotten in a coat pocket, then through the wash. Tapwell turns that punch card into an Apple Wallet pass. No app to download. One scan at the counter, and her stamps live right on her phone. For the cafe: no more printing cards, and regulars who keep coming back. That's Tapwell.

| Time | Voiceover | On-screen caption |
|---|---|---|
| 0:00–0:04 | Meet Jess. Iced latte at Matcha & Crumb, every single morning. | Every morning. *Iced latte.* |
| 0:04–0:08.5 | But her paper punch card? Forgotten in a coat pocket, then through the wash. | Paper cards get **washed.** |
| 0:08.5–0:13.5 | Tapwell turns that punch card into an Apple Wallet pass. No app to download. | Now it's in **Apple Wallet.** |
| 0:13.5–0:18 | One scan at the counter, and her stamps live right on her phone. | One scan. *Stamps saved.* |
| 0:18–0:24 | For the cafe: no more printing cards, and regulars who keep coming back. That's Tapwell. | Less paper. **More regulars.** |

## Reel 2: How it works at the counter (26s, 60 words)

> Here's how Tapwell works at a busy cafe counter. First visit: they scan the counter QR and add the card to Apple Wallet in seconds. Next visit, your barista scans their pass at checkout. One scan, one stamp. On the tenth stamp, a free drink unlocks, right on their lock screen. No punching, no app, and no slowing down the line.

| Time | Voiceover | On-screen caption |
|---|---|---|
| 0:00–0:03.5 | Here's how Tapwell works at a busy cafe counter. | How it works *at the counter.* |
| 0:03.5–0:10 | First visit: they scan the counter QR and add the card to Apple Wallet in seconds. | STEP 01 · Scan. Add. **Saved.** |
| 0:10–0:15.5 | Next visit, your barista scans their pass at checkout. One scan, one stamp. | STEP 02 · One scan. **One stamp.** |
| 0:15.5–0:21 | On the tenth stamp, a free drink unlocks, right on their lock screen. | STEP 03 · Rewards land on the *lock screen.* |
| 0:21–0:26 | No punching, no app, and no slowing down the line. | The line **keeps moving.** |

## Reel 3: Why cafes use it (25s, 63 words)

> Someone tries your iced matcha for the first time. How do you get them back? With Tapwell, that first visit starts a stamp card in Apple Wallet. A reason to return. Your card lives on their phone, with updates right on the lock screen. Hard to forget you. No lost paper cards. No asking anyone to download another app. Turn first-timers into regulars. That's Tapwell.

| Time | Voiceover | On-screen caption |
|---|---|---|
| 0:00–0:04 | Someone tries your iced matcha for the first time. How do you get them back? | First visit. *Will they come back?* |
| 0:04–0:10 | With Tapwell, that first visit starts a stamp card in Apple Wallet. A reason to return. | Visit one starts a **reason to return.** |
| 0:10–0:15.5 | Your card lives on their phone, with updates right on the lock screen. Hard to forget you. | Stay on their **lock screen.** |
| 0:15.5–0:20.5 | No lost paper cards. No asking anyone to download another app. | No lost cards. *No extra app.* |
| 0:20.5–0:25 | Turn first-timers into regulars. That's Tapwell. | First-timers into **regulars.** |

## Adding the voiceover

1. Save the files as `reel1.mp3`, `reel2.mp3`, `reel3.mp3` in `video/public/`.
2. Render with the audio:

```bash
cd video
npx remotion render Reel1-WhatItIs out/reel1.mp4 --props='{"voiceover":"reel1.mp3","showSafeArea":false}'
npx remotion render Reel2-HowItWorks out/reel2.mp4 --props='{"voiceover":"reel2.mp3","showSafeArea":false}'
npx remotion render Reel3-WhyCafes out/reel3.mp4 --props='{"voiceover":"reel3.mp3","showSafeArea":false}'
```

Without `--props` the Reels render silent with captions only.

## Reel 4: "If I were to own a matcha shop" (32s, quick pace, stick-figure style, 69 words)

> If I were to own a matcha shop... paper punch cards? Gone. Customers scan one QR code at the counter, and the card saves straight to Apple Wallet. No app. Every visit, my barista scans it. One scan, one stamp. Ten stamps? Free matcha, right on their lock screen. And I can see exactly who keeps coming back. That's how first-timers become regulars. Tapwell. Loyalty cards for cafes.

| Time | Voiceover |
|---|---|
| 0:00–0:03.2 | If I were to own a matcha shop... |
| 0:03.2–0:05.6 | paper punch cards? Gone. |
| 0:05.6–0:09 | Customers scan one QR code at the counter, |
| 0:09–0:12.8 | and the card saves straight to Apple Wallet. No app. |
| 0:12.8–0:16.8 | Every visit, my barista scans it. One scan, one stamp. |
| 0:16.8–0:20.6 | Ten stamps? Free matcha, right on their lock screen. |
| 0:20.6–0:24 | And I can see exactly who keeps coming back. |
| 0:24–0:28 | That's how first-timers become regulars. |
| 0:28–0:32 | Tapwell. Loyalty cards for cafes. |

Render with voiceover: `npx remotion render Reel4-MatchaShop out/reel4.mp4 --props='{"voiceover":"reel4.mp3","showSafeArea":false}'`
Tip: this one works best with an upbeat trending sound added in Instagram/TikTok under the voiceover.
