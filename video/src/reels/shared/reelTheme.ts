// 9:16 Reel canvas and Instagram-safe zones.
export const REEL = { width: 1080, height: 1920, fps: 30 };

/** Keep text and key visuals inside this box so Instagram's UI never covers them. */
export const SAFE = {
  top: 250, // profile row / "Reels" header
  bottom: 420, // caption, username, audio row
  left: 80,
  right: 150, // like / comment / share buttons
};

export const sec = (s: number) => Math.round(s * REEL.fps);

export type Beat = {
  /** Start, in seconds. */
  start: number;
  /** End, in seconds. */
  end: number;
  /** What the voiceover says during this beat. */
  vo: string;
  /** On-screen caption. *word* = gold serif italic, [words] = gold pill. */
  caption: string;
};

/** Frame range of a beat. */
export const beatFrames = (b: Beat) => ({ from: sec(b.start), durationInFrames: sec(b.end) - sec(b.start) });
