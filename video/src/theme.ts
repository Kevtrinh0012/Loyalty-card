import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
const serif = loadSerif("normal", { weights: ["400"], subsets: ["latin"] });
loadSerif("italic", { weights: ["400"], subsets: ["latin"] });

export const FONTS = {
  sans: inter.fontFamily,
  serif: serif.fontFamily,
};

export const COLORS = {
  navy: "#0B132B",
  navy2: "#14203C",
  gold: "#C8A464",
  goldSoft: "#E3CB97",
  forest: "#143D30",
  forestLight: "#1D5543",
  text: "#F8FAFC",
  slate: "#94A3B8",
  paper: "#F3EBDA",
  paperInk: "#3B3326",
};

export const VIDEO = {
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 450, // 15 seconds
};

// Smooth, no-overshoot spring used for most editorial motion.
export const SMOOTH = { damping: 200, mass: 0.9, stiffness: 120 };
// Slightly livelier spring for stamp fills (tiny, controlled settle).
export const STAMP = { damping: 16, mass: 0.6, stiffness: 160 };
