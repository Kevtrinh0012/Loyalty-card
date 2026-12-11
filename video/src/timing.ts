// Every moment of the 15s timeline in absolute frames (30fps).
// Change a number here to retime the whole video.
export const T = {
  // Scene 1: Hook (0s-4s)
  hookIn: 6,
  paperIn: 4,
  paperOut: 78,
  hookOut: 108,

  // Scene 2: Scan & Stamp (4s-10s)
  proofIn: 122,
  standIn: 134,
  phoneIn: 118,
  scanStart: 160,
  scanEnd: 196,
  proofOut: 296,

  // Stamp fill times: 1 -> 5 -> 8 (scene 2), then 9 -> 10 (scene 3)
  stamps: [200, 226, 231, 236, 241, 262, 267, 272, 306, 324],

  // Scene 3: Payoff (10s-15s)
  payoffIn: 308,
  notification: 340,
  lockup: 384,
};
