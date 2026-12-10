"use client";
import { useEffect, useRef, useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { ArrowRight, Chevron, Qr, Refresh, Scan, Wallet } from "./icons";
import { IPhone, QrCode, WalletPass, type PassFinish } from "./phone";
import { SiteFooter, SiteNav, useGoToSection } from "./site";
import { STAMPS_NEEDED, useStore, type Design } from "./store";

const FAQ = [
  {
    q: "Do my guests need to download an app?",
    a: "No. They scan the QR plaque on your counter with their iPhone camera, and one tap adds your punch card to Apple Wallet.",
  },
  {
    q: "How do stamps get added?",
    a: `At checkout, staff scan the QR code on the guest's pass with the ${BRAND_NAME} scanner on any phone or tablet. The pass updates a moment later.`,
  },
  {
    q: "What do I need at the counter?",
    a: "Just the engraved QR stand we send you, plus a phone or tablet your staff already use. We set it up with your team in person.",
  },
];

const FINISHES: { id: PassFinish; label: string }[] = [
  { id: "forest", label: "Botanical Forest & Bronze" },
  { id: "stone", label: "Warm Stone & Ink" },
  { id: "midnight", label: "Midnight Slate" },
  { id: "sage", label: "Sage & Ivory" },
];

function slug(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "your-cafe"
  );
}

export default function Marketing() {
  const go = useGoToSection();
  return (
    <div className="tw-mkt">
      <SiteNav />
      <Hero onCustomize={() => go("studio")} />
      <Studio />
      <Steps />
      <Faq />
      <SiteFooter />
    </div>
  );
}

function Hero({ onCustomize }: { onCustomize: () => void }) {
  const { state, setView, scan, redeem } = useStore();
  const [scanning, setScanning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const full = state.stamps >= STAMPS_NEEDED;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const test = () => {
    if (scanning) return;
    if (full) {
      redeem();
      return;
    }
    setScanning(true);
    timer.current = setTimeout(() => {
      setScanning(false);
      scan();
    }, 850);
  };

  return (
    <header className="tw-hero2" id="top">
      <div className="tw-hero2-inner">
        <div className="tw-hero2-copy">
          <span className="tw-kicker">QR + Apple Wallet loyalty</span>
          <h1>
            Turn first-time guests into daily regulars<span className="tw-gold">—right inside Apple Wallet.</span>
          </h1>
          <p>
            Guests scan your countertop QR plaque to add your branded punch card in seconds. No app downloads, no paper cards.
          </p>
          <div className="tw-hero2-actions">
            <button className="tw-pill tw-pill-gold tw-pill-lg" onClick={() => setView("plans")}>
              Get Started <ArrowRight size={16} />
            </button>
            <button className="tw-text-link" onClick={onCustomize}>
              Customize a pass ↓
            </button>
          </div>
        </div>

        <div className="tw-hero2-phone">
          <IPhone dark>
            <div className="tw-wallet">
              <div className="tw-wallet-bar">
                <span className="tw-wallet-bar-done">Done</span>
                <span className="tw-wallet-more">•••</span>
              </div>
              <div className="tw-wallet-front">
                <WalletPass stamps={state.stamps} scanCount={state.scanCount} scanning={scanning} />
              </div>
            </div>
          </IPhone>
          <button className="tw-test-scan" onClick={test} disabled={scanning}>
            {full ? <Refresh size={15} /> : <Scan size={15} />}
            {scanning ? "Scanning…" : full ? "Redeem & reset" : "Test QR Scan +1"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Studio() {
  const { state, setDesign, setView } = useStore();
  const d = state.design;
  const set = (patch: Partial<Design>) => setDesign(patch);

  return (
    <section className="tw-section" id="studio">
      <div className="tw-section-head tw-head-left">
        <span className="tw-kicker tw-kicker-dark">Live Pass Studio</span>
        <h2>Design your card in a minute.</h2>
        <p>Change anything on the left. The Wallet pass and your countertop stand update as you go.</p>
      </div>

      <div className="tw-studio">
        <div className="tw-studio-form">
          <label className="tw-field">
            <span>Business name</span>
            <input value={d.business} maxLength={32} onChange={(e) => set({ business: e.target.value })} />
          </label>
          <label className="tw-field">
            <span>Reward goal</span>
            <input value={d.reward} maxLength={40} onChange={(e) => set({ reward: e.target.value })} />
          </label>
          <div className="tw-field">
            <span>Stamps required</span>
            <div className="tw-seg-pills" role="group" aria-label="Stamps required">
              {([6, 8, 10] as const).map((n) => (
                <button key={n} className={d.stamps === n ? "is-on" : ""} onClick={() => set({ stamps: n })}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="tw-field">
            <span>Card finish</span>
            <div className="tw-swatches" role="group" aria-label="Card finish">
              {FINISHES.map((f) => (
                <button key={f.id} className={`tw-swatch ${d.finish === f.id ? "is-on" : ""}`} onClick={() => set({ finish: f.id })} title={f.label}>
                  <i className={`tw-swatch-chip tw-chip-${f.id}`} />
                  <small>{f.label}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="tw-field">
            <span>Countertop stand finish</span>
            <div className="tw-seg-pills" role="group" aria-label="Stand finish">
              <button className={d.stand === "brass" ? "is-on" : ""} onClick={() => set({ stand: "brass" })}>
                Brushed Brass
              </button>
              <button className={d.stand === "black" ? "is-on" : ""} onClick={() => set({ stand: "black" })}>
                Matte Black
              </button>
            </div>
          </div>
        </div>

        <div className="tw-studio-preview">
          <div className="tw-studio-stage">
            <div className="tw-studio-pass">
              <span className="tw-preview-label">Apple Wallet pass</span>
              <WalletPass
                stamps={Math.max(1, d.stamps - 3)}
                shopName={d.business}
                rewardName={d.reward}
                total={d.stamps}
                finish={d.finish}
                memberName="Guest"
                passId="PREVIEW-0001"
              />
            </div>
            <div className="tw-studio-stand-wrap">
              <span className="tw-preview-label">Countertop stand</span>
              <Stand name={d.business} finish={d.stand} />
            </div>
          </div>
          <button className="tw-pill tw-pill-dark tw-pill-lg" onClick={() => setView("plans")}>
            Use This Design <ArrowRight size={16} /> Get Started
          </button>
        </div>
      </div>
    </section>
  );
}

function Stand({ name, finish }: { name: string; finish: "brass" | "black" }) {
  return (
    <div className={`tw-plaque tw-plaque-${finish}`} aria-label={`${finish === "brass" ? "Brushed brass" : "Matte black"} QR stand`}>
      <div className="tw-plaque-face">
        <span className="tw-plaque-name">{name || "Your Cafe"}</span>
        <span className="tw-plaque-qr">
          <QrCode value={`https://tapwell.example/j/${slug(name)}`} size={92} />
        </span>
        <span className="tw-plaque-cta">Scan to join · Apple Wallet</span>
      </div>
      <div className="tw-plaque-base" />
    </div>
  );
}

function Steps() {
  const cards = [
    {
      icon: Qr,
      title: "Engraved Countertop QR Stand",
      body: "A solid stand engraved with your name and QR code ships with every plan. No printed paper signs that curl or fade.",
    },
    {
      icon: Wallet,
      title: "2-Second Apple Wallet Add",
      body: "Guests scan with the camera, Safari opens, and one tap saves the card. There is no app to download.",
    },
    {
      icon: Refresh,
      title: "Automatic Stamp & Reward Updates",
      body: "Staff scan the pass at checkout and it updates on the guest's phone. When the card fills up, the reward unlocks by itself.",
    },
  ];
  return (
    <section className="tw-section" id="how">
      <div className="tw-section-head tw-head-left">
        <span className="tw-kicker tw-kicker-dark">How it works</span>
        <h2>Scan. Stamp. Return.</h2>
      </div>
      <div className="tw-steps3">
        {cards.map(({ icon: Icon, title, body }, i) => (
          <article key={title} className="tw-step-card">
            <div className="tw-step-top">
              <span className="tw-step-icon">
                <Icon size={20} />
              </span>
              <span className="tw-step-n">0{i + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="tw-section tw-section-narrow" id="faq">
      <div className="tw-section-head tw-head-left">
        <span className="tw-kicker tw-kicker-dark">FAQ</span>
        <h2>Questions, answered.</h2>
      </div>
      <div className="tw-faq">
        {FAQ.map((f, i) => (
          <div key={f.q} className={`tw-faq-item ${open === i ? "is-open" : ""}`}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              {f.q}
              <Chevron size={18} />
            </button>
            {open === i ? <p>{f.a}</p> : null}
          </div>
        ))}
      </div>
    </section>
  );
}
