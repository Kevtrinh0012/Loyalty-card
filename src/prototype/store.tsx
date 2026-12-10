"use client";
/**
 * Shared, in-browser state for the prototype. Every view reads from here, so a
 * tap in the customer simulator shows up in the merchant dashboard and a nudge
 * from the dashboard shows up on the customer's lock screen. Nothing is saved
 * on a server: "Reset demo" puts it all back.
 */
import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";

export const STAMPS_NEEDED = 8;
export const REWARD_NAME = "Free Signature Drink";
export const SHOP_NAME = "Matcha & Crumb";
export const AVG_TICKET = 7.25;

export type View = "marketing" | "dashboard" | "customer";
export type PhoneScreen = "wallet" | "lock" | "activity" | "profile";
export type Column = "new" | "active" | "oneAway" | "redeemed";
export type Location = "Capitol Hill Cafe" | "South Lake Union Bar" | "Online Roastery";

export const LOCATIONS: Location[] = ["Capitol Hill Cafe", "South Lake Union Bar", "Online Roastery"];

export type Customer = {
  id: string;
  name: string;
  drink: string;
  lastTap: string;
  stamps: number;
  passId: string;
  location: Location;
  column: Column;
  /** the one customer you can play as in the simulator */
  hero?: boolean;
  rewardReady?: boolean;
};

export type ActivityItem = { id: number; when: string; title: string; detail: string; kind: "tap" | "reward" | "nudge" | "join" };

type State = {
  view: View;
  phoneScreen: PhoneScreen;
  /** lock-screen banner visible */
  banner: boolean;
  /** why the banner fired: walking past, or a nudge sent from the dashboard */
  bannerSource: "walk" | "nudge";
  /** pass pulses briefly after opening it from the banner */
  passHighlight: number;
  stamps: number;
  rewardsEarned: number;
  /** increments on every stamp so the newest stamp can animate */
  tapCount: number;
  weekTaps: number[]; // Mon..Fri, striped bars (all NFC taps)
  weekStamps: number[]; // Mon..Fri, solid bars (stamps issued)
  activePasses: number;
  revenue: number;
  repeatRate: number;
  customers: Customer[];
  /** customers not drawn as cards, per column, so counts look real */
  hiddenCounts: Record<Column, number>;
  activity: ActivityItem[];
  liveEvent: string | null;
  nextId: number;
};

type Action =
  | { type: "setView"; view: View }
  | { type: "setPhoneScreen"; screen: PhoneScreen }
  | { type: "tap"; time: string }
  | { type: "redeem"; time: string }
  | { type: "walkPast"; time: string }
  | { type: "nudge"; time: string }
  | { type: "openFromBanner" }
  | { type: "dismissBanner" }
  | { type: "issuePass"; name: string; drink: string; location: Location; time: string }
  | { type: "reset" };

const HERO_ID = "maya";

const initialCustomers: Customer[] = [
  // New NFC taps
  { id: "c1", name: "Jordan Ellis", drink: "Iced Hojicha Latte", lastTap: "Today, 9:12 AM", stamps: 1, passId: "MC-4A19-0311", location: "Capitol Hill Cafe", column: "new" },
  { id: "c2", name: "Priya Raman", drink: "Oat Cortado", lastTap: "Today, 8:47 AM", stamps: 1, passId: "MC-4A17-0298", location: "South Lake Union Bar", column: "new" },
  { id: "c3", name: "Theo Nakamura", drink: "Black Sesame Latte", lastTap: "Yesterday, 4:05 PM", stamps: 1, passId: "MC-4A12-0274", location: "Capitol Hill Cafe", column: "new" },
  // Active stampers
  { id: "c4", name: "Grace Okafor", drink: "Yuzu Matcha Tonic", lastTap: "Today, 7:58 AM", stamps: 4, passId: "MC-3F88-0190", location: "Capitol Hill Cafe", column: "active" },
  { id: "c5", name: "Leo Martins", drink: "Flat White", lastTap: "Yesterday, 12:30 PM", stamps: 3, passId: "MC-3F71-0177", location: "South Lake Union Bar", column: "active" },
  { id: "c6", name: "Hana Kim", drink: "Strawberry Matcha", lastTap: "Mon, 3:14 PM", stamps: 5, passId: "MC-3F52-0163", location: "Online Roastery", column: "active" },
  // 1 stamp away
  { id: HERO_ID, name: "Maya Chen", drink: "Ceremonial Matcha Latte", lastTap: "Today, 8:21 AM", stamps: 7, passId: "MC-7F21-0842", location: "Capitol Hill Cafe", column: "oneAway", hero: true },
  { id: "c8", name: "Sam Whitaker", drink: "Cardamom Bun + Drip", lastTap: "Yesterday, 9:40 AM", stamps: 7, passId: "MC-2B34-0121", location: "South Lake Union Bar", column: "oneAway" },
  { id: "c9", name: "Aiko Tanaka", drink: "Usucha, no sugar", lastTap: "Tue, 2:02 PM", stamps: 7, passId: "MC-2B19-0108", location: "Capitol Hill Cafe", column: "oneAway" },
  // Reward redeemed
  { id: "c10", name: "Daniel Reyes", drink: "Honey Lavender Latte", lastTap: "Today, 7:31 AM", stamps: 0, passId: "MC-1C77-0064", location: "Capitol Hill Cafe", column: "redeemed" },
  { id: "c11", name: "Chloe Bennett", drink: "Matcha Affogato", lastTap: "Yesterday, 5:18 PM", stamps: 0, passId: "MC-1C41-0052", location: "South Lake Union Bar", column: "redeemed" },
  { id: "c12", name: "Marcus Lee", drink: "Single-Origin Pour Over", lastTap: "Mon, 10:06 AM", stamps: 0, passId: "MC-1C08-0039", location: "Online Roastery", column: "redeemed" },
];

export const initialState: State = {
  view: "marketing",
  phoneScreen: "wallet",
  banner: false,
  bannerSource: "walk",
  passHighlight: 0,
  stamps: 7,
  rewardsEarned: 2,
  tapCount: 0,
  weekTaps: [148, 176, 162, 191, 207],
  weekStamps: [121, 149, 138, 167, 183],
  activePasses: 1284,
  revenue: 15890,
  repeatRate: 68,
  customers: initialCustomers,
  hiddenCounts: { new: 9, active: 14, oneAway: 10, redeemed: 9 },
  activity: [
    { id: 3, when: "Today, 8:21 AM", title: "Stamp collected", detail: "NFC tap · Capitol Hill Cafe", kind: "tap" },
    { id: 2, when: "Sat, 10:04 AM", title: "Stamp collected", detail: "NFC tap · Capitol Hill Cafe", kind: "tap" },
    { id: 1, when: "Nov 18", title: "Reward redeemed", detail: "Free Signature Drink", kind: "reward" },
  ],
  liveEvent: null,
  nextId: 100,
};

function columnForHero(stamps: number, justRedeemed: boolean): Column {
  if (justRedeemed) return "redeemed";
  if (stamps >= STAMPS_NEEDED - 1) return "oneAway";
  return "active";
}

function updateHero(customers: Customer[], patch: Partial<Customer>): Customer[] {
  return customers.map((c) => (c.id === HERO_ID ? { ...c, ...patch } : c));
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "setView":
      return { ...state, view: action.view };
    case "setPhoneScreen":
      return { ...state, phoneScreen: action.screen, banner: action.screen === "lock" ? state.banner : false };
    case "tap": {
      if (state.stamps >= STAMPS_NEEDED) return state; // card full: redeem first
      const stamps = state.stamps + 1;
      const full = stamps >= STAMPS_NEEDED;
      const weekTaps = [...state.weekTaps];
      const weekStamps = [...state.weekStamps];
      weekTaps[4] += 1;
      weekStamps[4] += 1;
      const id = state.nextId;
      return {
        ...state,
        stamps,
        tapCount: state.tapCount + 1,
        weekTaps,
        weekStamps,
        revenue: Math.round((state.revenue + AVG_TICKET) * 100) / 100,
        customers: updateHero(state.customers, {
          stamps,
          lastTap: action.time,
          rewardReady: full,
          column: columnForHero(stamps, false),
        }),
        activity: [
          {
            id,
            when: action.time,
            title: full ? "Reward unlocked" : "Stamp collected",
            detail: full ? REWARD_NAME : "NFC tap · Capitol Hill Cafe",
            kind: full ? ("reward" as const) : ("tap" as const),
          },
          ...state.activity,
        ].slice(0, 12),
        liveEvent: full ? `Maya Chen unlocked a ${REWARD_NAME}` : `Maya Chen tapped in · stamp ${stamps}/${STAMPS_NEEDED}`,
        nextId: id + 1,
        banner: false,
      };
    }
    case "redeem": {
      if (state.stamps < STAMPS_NEEDED) return state;
      const id = state.nextId;
      return {
        ...state,
        stamps: 0,
        rewardsEarned: state.rewardsEarned + 1,
        repeatRate: Math.min(99, state.repeatRate + 1),
        customers: updateHero(state.customers, { stamps: 0, rewardReady: false, column: "redeemed", lastTap: action.time }),
        activity: [{ id, when: action.time, title: "Reward redeemed", detail: `${REWARD_NAME} · Capitol Hill Cafe`, kind: "reward" as const }, ...state.activity].slice(0, 12),
        liveEvent: `Maya Chen redeemed a ${REWARD_NAME}`,
        nextId: id + 1,
      };
    }
    case "walkPast":
    case "nudge": {
      const id = state.nextId;
      const nudge = action.type === "nudge";
      return {
        ...state,
        view: nudge ? "customer" : state.view,
        phoneScreen: "lock",
        banner: true,
        bannerSource: nudge ? "nudge" : "walk",
        activity: [
          { id, when: action.time, title: nudge ? "Nudge from Matcha & Crumb" : "Near Matcha & Crumb", detail: "Lock-screen reminder", kind: "nudge" as const },
          ...state.activity,
        ].slice(0, 12),
        liveEvent: nudge ? "Geofence nudge sent to Maya Chen" : "Maya Chen walked past Capitol Hill Cafe",
        nextId: id + 1,
      };
    }
    case "openFromBanner":
      return { ...state, banner: false, phoneScreen: "wallet", passHighlight: state.passHighlight + 1 };
    case "dismissBanner":
      return { ...state, banner: false };
    case "issuePass": {
      const id = state.nextId;
      const customer: Customer = {
        id: `n${id}`,
        name: action.name,
        drink: action.drink,
        lastTap: action.time,
        stamps: 1,
        passId: `MC-${(0x5a00 + id).toString(16).toUpperCase()}-${String(1285 + id - 100).padStart(4, "0")}`,
        location: action.location,
        column: "new",
      };
      return {
        ...state,
        customers: [customer, ...state.customers],
        activePasses: state.activePasses + 1,
        liveEvent: `Pass issued to ${action.name}`,
        nextId: id + 1,
      };
    }
    case "reset":
      return { ...initialState, view: state.view };
  }
}

type Ctx = {
  state: State;
  setView: (v: View) => void;
  setPhoneScreen: (s: PhoneScreen) => void;
  tap: () => void;
  redeem: () => void;
  walkPast: () => void;
  nudge: () => void;
  openFromBanner: () => void;
  dismissBanner: () => void;
  issuePass: (name: string, drink: string, location: Location) => void;
  reset: () => void;
};

const StoreContext = createContext<Ctx | null>(null);

/** "Today, 9:41 AM" from the visitor's clock. Only called from click handlers. */
export function nowLabel(): string {
  return `Today, ${new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo<Ctx>(
    () => ({
      state,
      setView: (view) => {
        dispatch({ type: "setView", view });
        if (typeof window !== "undefined") window.scrollTo({ top: 0 });
      },
      setPhoneScreen: (screen) => dispatch({ type: "setPhoneScreen", screen }),
      tap: () => dispatch({ type: "tap", time: nowLabel() }),
      redeem: () => dispatch({ type: "redeem", time: nowLabel() }),
      walkPast: () => dispatch({ type: "walkPast", time: nowLabel() }),
      nudge: () => {
        dispatch({ type: "nudge", time: nowLabel() });
        if (typeof window !== "undefined") window.scrollTo({ top: 0 });
      },
      openFromBanner: () => dispatch({ type: "openFromBanner" }),
      dismissBanner: () => dispatch({ type: "dismissBanner" }),
      issuePass: (name, drink, location) => dispatch({ type: "issuePass", name, drink, location, time: nowLabel() }),
      reset: () => dispatch({ type: "reset" }),
    }),
    [state],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Ctx {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
