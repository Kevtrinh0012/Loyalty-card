"use client";
/**
 * Shared, in-browser state for the prototype. Every view reads from here, so a
 * checkout QR scan in the customer view shows up in the merchant dashboard. Nothing is saved
 * on a server: "Reset demo" puts it all back.
 */
import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";

export const STAMPS_NEEDED = 8;
export const REWARD_NAME = "Free Signature Drink";
export const SHOP_NAME = "Matcha & Crumb";
/** Owner-entered average ticket, used to estimate revenue when no POS is connected */
export const AVG_TICKET = 7.25;

export type View = "marketing" | "plans" | "dashboard" | "customer";
export type Column = "new" | "active" | "oneAway" | "redeemed";
export type Location = "Capitol Hill Cafe" | "South Lake Union Bar" | "Online Roastery";

export const LOCATIONS: Location[] = ["Capitol Hill Cafe", "South Lake Union Bar", "Online Roastery"];

export type Customer = {
  id: string;
  /** null when the guest skipped the optional name/email step: we only know the pass */
  name: string | null;
  lastScan: string;
  stamps: number;
  visits: number;
  passId: string;
  location: Location;
  column: Column;
  /** the one customer you can play as in the simulator */
  hero?: boolean;
  rewardReady?: boolean;
};

export type Design = {
  business: string;
  reward: string;
  stamps: 6 | 8 | 10;
  finish: "espresso" | "alabaster" | "sage" | "obsidian";
  stand: "brass" | "black";
};

export const DEFAULT_DESIGN: Design = {
  business: "Matcha & Crumb",
  reward: "Free Ceremonial Matcha Latte",
  stamps: 8,
  finish: "espresso",
  stand: "brass",
};

type State = {
  view: View;
  /** the pass a visitor designed in the Pass Studio; carried into checkout */
  design: Design;
  stamps: number;
  rewardsEarned: number;
  /** increments on every stamp so the newest stamp can animate */
  scanCount: number;
  weekJoins: number[]; // Mon..Fri, striped bars: counter QR scans that added a pass
  weekStamps: number[]; // Mon..Fri, solid bars: checkout scans that added a stamp
  passesInWallet: number;
  passesAdded7d: number;
  passesRemoved7d: number;
  repeatVisits30d: number;
  repeatRate: number;
  customers: Customer[];
  /** customers not drawn as cards, per column, so counts look real */
  hiddenCounts: Record<Column, number>;
  liveEvent: string | null;
  nextId: number;
};

type Action =
  | { type: "setView"; view: View }
  | { type: "setDesign"; patch: Partial<Design> }
  | { type: "scan"; time: string }
  | { type: "redeem"; time: string }
  | { type: "issuePass"; name: string | null; location: Location; time: string }
  | { type: "reset" };

const HERO_ID = "maya";

const initialCustomers: Customer[] = [
  // New passes
  { id: "c1", name: "Jordan Ellis", lastScan: "Today, 9:12 AM", stamps: 1, visits: 1, passId: "MC-4A19-0311", location: "Capitol Hill Cafe", column: "new" },
  { id: "c2", name: null, lastScan: "Today, 8:47 AM", stamps: 1, visits: 1, passId: "MC-4A17-0298", location: "South Lake Union Bar", column: "new" },
  { id: "c3", name: "Theo Nakamura", lastScan: "Yesterday, 4:05 PM", stamps: 1, visits: 1, passId: "MC-4A12-0274", location: "Capitol Hill Cafe", column: "new" },
  // Collecting stamps
  { id: "c4", name: "Grace Okafor", lastScan: "Today, 7:58 AM", stamps: 4, visits: 12, passId: "MC-3F88-0190", location: "Capitol Hill Cafe", column: "active" },
  { id: "c5", name: null, lastScan: "Yesterday, 12:30 PM", stamps: 3, visits: 3, passId: "MC-3F71-0177", location: "South Lake Union Bar", column: "active" },
  { id: "c6", name: "Hana Kim", lastScan: "Mon, 3:14 PM", stamps: 5, visits: 5, passId: "MC-3F52-0163", location: "Online Roastery", column: "active" },
  // 1 stamp away
  { id: HERO_ID, name: "Maya Chen", lastScan: "Today, 8:21 AM", stamps: 7, visits: 23, passId: "MC-7F21-0842", location: "Capitol Hill Cafe", column: "oneAway", hero: true },
  { id: "c8", name: "Sam Whitaker", lastScan: "Yesterday, 9:40 AM", stamps: 7, visits: 7, passId: "MC-2B34-0121", location: "South Lake Union Bar", column: "oneAway" },
  { id: "c9", name: null, lastScan: "Tue, 2:02 PM", stamps: 7, visits: 15, passId: "MC-2B19-0108", location: "Capitol Hill Cafe", column: "oneAway" },
  // Reward redeemed
  { id: "c10", name: "Daniel Reyes", lastScan: "Today, 7:31 AM", stamps: 0, visits: 16, passId: "MC-1C77-0064", location: "Capitol Hill Cafe", column: "redeemed" },
  { id: "c11", name: "Chloe Bennett", lastScan: "Yesterday, 5:18 PM", stamps: 0, visits: 8, passId: "MC-1C41-0052", location: "South Lake Union Bar", column: "redeemed" },
  { id: "c12", name: null, lastScan: "Mon, 10:06 AM", stamps: 0, visits: 8, passId: "MC-1C08-0039", location: "Online Roastery", column: "redeemed" },
];

export const initialState: State = {
  view: "marketing",
  design: DEFAULT_DESIGN,
  stamps: 7,
  rewardsEarned: 2,
  scanCount: 0,
  weekJoins: [9, 12, 8, 11, 6],
  weekStamps: [121, 149, 138, 167, 183],
  passesInWallet: 1284,
  passesAdded7d: 46,
  passesRemoved7d: 9,
  repeatVisits30d: 2192,
  repeatRate: 68,
  customers: initialCustomers,
  hiddenCounts: { new: 9, active: 14, oneAway: 10, redeemed: 9 },
  liveEvent: null,
  nextId: 100,
};

function columnForHero(stamps: number, justRedeemed: boolean): Column {
  if (justRedeemed) return "redeemed";
  if (stamps >= STAMPS_NEEDED - 1) return "oneAway";
  return "active";
}

function updateHero(customers: Customer[], patch: (c: Customer) => Partial<Customer>): Customer[] {
  return customers.map((c) => (c.id === HERO_ID ? { ...c, ...patch(c) } : c));
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "setView":
      return { ...state, view: action.view };
    case "setDesign":
      return { ...state, design: { ...state.design, ...action.patch } };
    case "scan": {
      if (state.stamps >= STAMPS_NEEDED) return state; // card full: redeem first
      const stamps = state.stamps + 1;
      const full = stamps >= STAMPS_NEEDED;
      const weekStamps = [...state.weekStamps];
      weekStamps[4] += 1;
      return {
        ...state,
        stamps,
        scanCount: state.scanCount + 1,
        weekStamps,
        repeatVisits30d: state.repeatVisits30d + 1,
        customers: updateHero(state.customers, (c) => ({
          stamps,
          visits: c.visits + 1,
          lastScan: action.time,
          rewardReady: full,
          column: columnForHero(stamps, false),
        })),
        liveEvent: full ? `Maya Chen's pass unlocked a ${REWARD_NAME}` : `Checkout scan · Maya Chen · stamp ${stamps}/${STAMPS_NEEDED}`,
        nextId: state.nextId + 1,
      };
    }
    case "redeem": {
      if (state.stamps < STAMPS_NEEDED) return state;
      return {
        ...state,
        stamps: 0,
        rewardsEarned: state.rewardsEarned + 1,
        repeatRate: Math.min(99, state.repeatRate + 1),
        customers: updateHero(state.customers, () => ({ stamps: 0, rewardReady: false, column: "redeemed", lastScan: action.time })),
        liveEvent: `Maya Chen redeemed a ${REWARD_NAME}`,
        nextId: state.nextId + 1,
      };
    }
    case "issuePass": {
      const id = state.nextId;
      const customer: Customer = {
        id: `n${id}`,
        name: action.name,
        lastScan: action.time,
        stamps: 1,
        visits: 1,
        passId: `MC-${(0x5a00 + id).toString(16).toUpperCase()}-${String(1285 + id - 100).padStart(4, "0")}`,
        location: action.location,
        column: "new",
      };
      const weekJoins = [...state.weekJoins];
      weekJoins[4] += 1;
      return {
        ...state,
        customers: [customer, ...state.customers],
        weekJoins,
        passesInWallet: state.passesInWallet + 1,
        passesAdded7d: state.passesAdded7d + 1,
        liveEvent: `Pass added to Apple Wallet · ${action.name ?? "Anonymous guest"}`,
        nextId: id + 1,
      };
    }
    case "reset":
      return { ...initialState, view: state.view, design: state.design };
  }
}

type Ctx = {
  state: State;
  setView: (v: View) => void;
  setDesign: (patch: Partial<Design>) => void;
  scan: () => void;
  redeem: () => void;
  issuePass: (name: string | null, location: Location) => void;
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
      setDesign: (patch) => dispatch({ type: "setDesign", patch }),
      scan: () => dispatch({ type: "scan", time: nowLabel() }),
      redeem: () => dispatch({ type: "redeem", time: nowLabel() }),
      issuePass: (name, location) => dispatch({ type: "issuePass", name, location, time: nowLabel() }),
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
