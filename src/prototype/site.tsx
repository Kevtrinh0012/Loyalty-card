"use client";
/** Pieces shared by the marketing page and the plans page: nav, footer, plan data. */
import { useEffect, useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Check, Sparkle } from "./icons";
import { useStore, type PlanId } from "./store";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 49,
    blurb: "One location, everything you need to bring regulars back.",
    features: ["Apple Wallet punch card", "Printable Join QR (PDF & PNG)", "Staff scanner in the browser", "Free in-person setup + staff training"],
  },
  {
    id: "studio",
    name: "Studio",
    price: 79,
    featured: true,
    blurb: "For busy cafes that want to win back quiet regulars.",
    features: ["Everything in Starter", "Lock-screen messages to all guests", "Comeback offers for lapsed guests", "Monthly money recap"],
  },
  {
    id: "collective",
    name: "Collective",
    price: 149,
    blurb: "Up to 3 locations on one pass, one dashboard.",
    features: ["Everything in Studio", "Stamps count at every location", "Per-location reports", "POS connection for exact revenue"],
  },
];

/** Yearly billing = 10 months for 12, shown as a per-month price. */
export function planPrice(p: Plan, yearly: boolean) {
  return yearly ? Math.round((p.price * 10) / 12) : p.price;
}

export function Wordmark() {
  return (
    <>
      <span className="tw-emblem" aria-hidden>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <rect x="4" y="4" width="6" height="6" rx="1.5" />
          <rect x="14" y="4" width="6" height="6" rx="1.5" />
          <rect x="4" y="14" width="6" height="6" rx="1.5" />
          <path d="M14 17h6M17 14v6" />
        </svg>
      </span>
      {BRAND_NAME}
    </>
  );
}

export type SectionId = "how" | "faq";

/** Go to a section of the marketing page, switching to that page first if needed. */
export function useGoToSection() {
  const { state, setView } = useStore();
  return (id: SectionId) => {
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (state.view === "marketing") scroll();
    else {
      setView("marketing");
      setTimeout(scroll, 80);
    }
  };
}

/**
 * Get Started always goes to Plans; sign-in comes after a plan is picked.
 * Owner Sign In opens the sign-in modal (Google or a magic link), or goes to
 * the dashboard once signed in.
 */
export function useAccountActions() {
  const { state, setView, openAuth } = useStore();
  return {
    getStarted: () => setView("plans"),
    ownerSignIn: () => (state.signedIn ? setView("dashboard") : openAuth("signin")),
    signedIn: state.signedIn,
  };
}

export function SiteNav() {
  const { setView } = useStore();
  const go = useGoToSection();
  const { getStarted, ownerSignIn, signedIn } = useAccountActions();
  return (
    <nav className="tw-nav">
      <button className="tw-wordmark" onClick={() => setView("marketing")}>
        <Wordmark />
      </button>
      <div className="tw-nav-links">
        <button onClick={() => go("how")}>How It Works</button>
        <button onClick={() => setView("plans")}>Plans</button>
        <button onClick={() => go("faq")}>FAQ</button>
      </div>
      <div className="tw-nav-cta">
        <button className="tw-pill tw-pill-ghost" onClick={ownerSignIn}>
          {signedIn ? "Dashboard" : "Owner Sign In"}
        </button>
        <button className="tw-pill tw-pill-gold" onClick={getStarted}>
          Get Started
        </button>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  const { setView } = useStore();
  const go = useGoToSection();
  const { getStarted, ownerSignIn } = useAccountActions();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const links: { label: string; go: () => void }[] = [
    { label: "How It Works", go: () => go("how") },
    { label: "Plans", go: () => setView("plans") },
    { label: "FAQ", go: () => go("faq") },
    { label: "Owner Sign In", go: ownerSignIn },
    { label: "Privacy", go: () => setToast("The privacy page isn't part of the prototype yet.") },
    { label: "Terms", go: () => setToast("The terms page isn't part of the prototype yet.") },
  ];

  return (
    <footer className="tw-footer">
      <div className="tw-footer-inner">
        <div className="tw-footer-row1">
          <div>
            <span className="tw-wordmark">
              <Wordmark />
            </span>
            <p>Apple Wallet punch cards for independent cafes. Scan to join, scan to stamp.</p>
          </div>
          <button className="tw-pill tw-pill-gold tw-pill-lg" onClick={getStarted}>
            Get Started
          </button>
        </div>
        <div className="tw-footer-row2">
          <nav>
            {links.map((l) => (
              <button key={l.label} onClick={l.go}>
                {l.label}
              </button>
            ))}
          </nav>
          <span>© 2026 {BRAND_NAME}. Prototype with made-up data.</span>
        </div>
      </div>
      {toast ? (
        <div className="tw-toast" role="status">
          {toast}
        </div>
      ) : null}
    </footer>
  );
}

export function BillingToggle({ yearly, setYearly }: { yearly: boolean; setYearly: (v: boolean) => void }) {
  return (
    <div className="tw-toggle" role="group" aria-label="Billing period">
      <button className={!yearly ? "is-on" : ""} onClick={() => setYearly(false)}>
        Monthly
      </button>
      <button className={yearly ? "is-on" : ""} onClick={() => setYearly(true)}>
        Yearly <span className="tw-save">2 months free + free acrylic stand</span>
      </button>
    </div>
  );
}

/** The three plan cards; picking one leads to sign-in (if needed), then checkout. */
export function PlanGrid() {
  const { state, selectPlan } = useStore();
  const yearly = state.yearly;
  return (
    <div className="tw-plans">
      {PLANS.map((p) => (
        <article key={p.id} className={`tw-plan ${p.featured ? "tw-dark" : ""}`}>
          {p.featured ? (
            <span className="tw-plan-flag">
              <Sparkle size={12} /> Most popular
            </span>
          ) : null}
          <h3>{p.name}</h3>
          <p className="tw-plan-blurb">{p.blurb}</p>
          <div className="tw-plan-price">
            ${planPrice(p, yearly)}
            <span>/mo per location</span>
          </div>
          {yearly ? <span className="tw-plan-yearly">Billed ${planPrice(p, yearly) * 12}/yr · acrylic stand free</span> : null}
          <ul>
            {p.features.map((f) => (
              <li key={f}>
                <Check size={15} /> {f}
              </li>
            ))}
          </ul>
          <button className={`tw-pill ${p.featured ? "tw-pill-gold" : "tw-pill-dark"} tw-pill-block`} onClick={() => selectPlan(p.id)}>
            Start {p.name}
          </button>
        </article>
      ))}
    </div>
  );
}
