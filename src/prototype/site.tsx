"use client";
/** Pieces shared by the marketing page and the plans page: nav, footer, plan data. */
import { useEffect, useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Qr } from "./icons";
import { useStore } from "./store";

export type Plan = {
  id: "starter" | "studio" | "collective";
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
    features: ["Apple Wallet punch card", "Countertop QR stand included", "Staff scanner on any phone or tablet", "Owner dashboard + monthly recap"],
  },
  {
    id: "studio",
    name: "Studio",
    price: 79,
    featured: true,
    blurb: "For busy cafes that want to win back quiet regulars.",
    features: ["Everything in Starter", "Pass update messages to all guests", "Comeback offers for lapsed guests", "In-person staff training"],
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
      <span className="tw-logo-dot">
        <Qr size={14} />
      </span>
      {BRAND_NAME}
    </>
  );
}

export function SiteNav({ onHowItWorks, onFaq }: { onHowItWorks: () => void; onFaq: () => void }) {
  const { setView } = useStore();
  return (
    <nav className="tw-nav">
      <button className="tw-wordmark" onClick={() => setView("marketing")}>
        <Wordmark />
      </button>
      <div className="tw-nav-links">
        <button onClick={onHowItWorks}>How It Works</button>
        <button onClick={() => setView("customer")}>Live Demo</button>
        <button onClick={() => setView("plans")}>Pricing</button>
        <button onClick={onFaq}>FAQ</button>
      </div>
      <div className="tw-nav-cta">
        <button className="tw-pill tw-pill-ghost" onClick={() => setView("dashboard")}>
          Log In
        </button>
        <button className="tw-pill tw-pill-dark" onClick={() => setView("plans")}>
          Get Started
        </button>
      </div>
    </nav>
  );
}

type FooterLink = { label: string; go?: () => void };

export function SiteFooter({ onHowItWorks }: { onHowItWorks: () => void }) {
  const { setView } = useStore();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const cols: { title: string; links: FooterLink[] }[] = [
    { title: "Product", links: [{ label: "How it works", go: onHowItWorks }, { label: "Pricing", go: () => setView("plans") }] },
    { title: "Compare", links: [{ label: "Paper punch cards" }, { label: "All comparisons" }] },
    { title: "Resources", links: [{ label: "Blog" }, { label: "Glossary" }, { label: "Punch card calculator" }, { label: "Local Favourites" }] },
    {
      title: "Company",
      links: [{ label: "Contact us" }, { label: "Partners" }, { label: "Owner sign in", go: () => setView("dashboard") }, { label: "Privacy" }, { label: "Terms" }],
    },
  ];

  return (
    <footer className="tw-footer">
      <div className="tw-footer-top">
        <div className="tw-footer-brand">
          <span className="tw-wordmark">
            <Wordmark />
          </span>
          <p>Apple Wallet punch cards for independent cafes. Scan to join, scan to stamp.</p>
        </div>
        <div className="tw-footer-cols">
          {cols.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <button onClick={l.go ?? (() => setToast(`"${l.label}" isn't part of the prototype yet.`))}>{l.label}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="tw-footer-bottom">
        <span>© 2026 {BRAND_NAME}. Prototype with made-up data.</span>
        <span>Apple Wallet is a trademark of Apple Inc.</span>
      </div>
      {toast ? (
        <div className="tw-toast" role="status">
          {toast}
        </div>
      ) : null}
    </footer>
  );
}
