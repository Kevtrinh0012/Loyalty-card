"use client";
import { useEffect, useRef, useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { ArrowRight, Check, Chevron, Qr, Refresh, Scan, Wallet } from "./icons";
import { IPhone, LockAlert, ShopMark, WalletDeck, WalletHeader, WalletPass } from "./phone";
import { BillingToggle, PlanGrid, SiteFooter, SiteNav, useAccountActions } from "./site";
import { changeMessage, useStore } from "./store";

const FAQ = [
  {
    q: "Do my guests need to download an app?",
    a: "No. Guests point their iPhone camera at the QR stand on your counter, Safari opens, and one tap saves your punch card to Apple Wallet. Nothing to install, no account to create.",
  },
  {
    q: "How do stamps get added at checkout?",
    a: `Your staff open the ${BRAND_NAME} scanner on the phone or tablet already at your register and scan the QR code on the guest's pass. The stamp shows up on their card a moment later.`,
  },
  {
    q: "Can someone cheat or screenshot the QR code to get free stamps?",
    a: "Not on their own. The QR stand on your counter only adds a card, it never adds stamps. Stamps are added only when your staff scan a pass at checkout, and every scan is logged with the time and the staff member, so a screenshot doesn't earn anything extra.",
  },
  {
    q: "What hardware do I need at the counter?",
    a: "Just your Join QR, printed for free or on an optional acrylic, walnut or brass countertop stand, plus any phone or tablet with a camera that your staff already use. No card readers, no special terminal.",
  },
  {
    q: "Does this work for Android users too, or just iPhone?",
    a: "This prototype shows Apple Wallet. The same card can also be issued to Google Wallet for Android guests, so everyone at your counter can join. Android support is planned for launch.",
  },
  {
    q: "How fast can we launch after signing up?",
    a: "Usually within a week. You design your card right after checkout and can print your Join QR the same day. A countertop stand, if you add one, ships in a few business days, and we train your team in one short visit.",
  },
];

export default function Marketing() {
  return (
    <div className="tw-mkt">
      <SiteNav />
      <Hero />
      <Steps />
      <PlansPreview />
      <Faq />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  const { state, scan, redeem } = useStore();
  const { getStarted } = useAccountActions();
  const d = state.design;
  const [scanning, setScanning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const full = state.stamps >= d.stamps;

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
    <header className="tw-hero3" id="top">
      <div className="tw-hero3-copy">
        <span className="tw-kicker">QR + Apple Wallet loyalty</span>
        <h1>
          Turn first-time guests into daily regulars<span className="tw-gold">—right inside Apple Wallet.</span>
        </h1>
        <p>Guests scan your countertop QR plaque to add your branded punch card in seconds. No app downloads, no paper cards.</p>
        <div className="tw-hero3-actions">
          <button className="tw-pill tw-pill-gold tw-pill-lg" onClick={getStarted}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="tw-hero3-stage">
        <div className="tw-hero-alert">
          <span className="tw-hero-alert-label">Lock screen · Apple Wallet update</span>
          <LockAlert key={state.alertCount} className={state.alertCount ? "is-fresh" : ""} shop={d.business} message={changeMessage(state.stamps, d.stamps, d.reward, d.changeTemplate)} />
        </div>
        <div className="tw-float tw-float-a">
          <span className="tw-float-dot">
            <Qr size={14} />
          </span>
          Counter QR · Instant Safari → Apple Wallet Add
        </div>
        <div className="tw-hcard tw-hcard-repeat">
          <div className="tw-hcard-top">
            <span className="tw-hcard-label">Repeat visits</span>
            <span className="tw-float-dot is-ok">
              <Check size={14} />
            </span>
          </div>
          <strong className="tw-hcard-big">+34%</strong>
          <div className="tw-hcard-bars" aria-hidden>
            {[38, 46, 44, 58, 63, 72, 86].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <span className="tw-hcard-foot">Zero app downloads</span>
        </div>
        <div className="tw-hcard tw-hcard-shop">
          <ShopMark size={42} />
          <div>
            <strong>{d.business}</strong>
            <span>Capitol Hill · Seattle</span>
          </div>
          <span className="tw-hcard-live">
            <span className="tw-dot-live" /> Join QR on the counter
          </span>
        </div>
        <button className="tw-test-scan" onClick={test} disabled={scanning}>
          {full ? <Refresh size={15} /> : <Scan size={15} />}
          {scanning ? "Scanning…" : full ? "Redeem & reset" : "Test QR Scan +1"}
        </button>

        <IPhone pro dark className="tw-hero3-phone">
          <div className="tw-wallet">
            <WalletHeader />
            <div className="tw-wallet-front">
              <WalletPass
                stamps={state.stamps}
                scanCount={state.scanCount}
                scanning={scanning}
                shopName={d.business}
                rewardName={d.reward}
                total={d.stamps}
                finish={d.finish}
                color={d.color}
              />
            </div>
            <WalletDeck />
          </div>
        </IPhone>
      </div>
    </header>
  );
}

function Steps() {
  const cards = [
    {
      icon: Qr,
      title: "Countertop Join QR",
      body: "Print your Join QR for free, or add an acrylic, walnut or brass stand. Guests scan it once to add your card.",
    },
    {
      icon: Wallet,
      title: "2-Second Apple Wallet Add",
      body: "Guests scan with the camera, Safari opens, and one tap saves the card. There is no app to download.",
    },
    {
      icon: Refresh,
      title: "Automatic Stamp & Reward Updates",
      body: "Staff scan the pass in the browser at checkout. The stamp lands on the guest's card with a lock-screen alert, and the reward unlocks by itself.",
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

function PlansPreview() {
  const { state, setYearly } = useStore();
  return (
    <section className="tw-section tw-landing-plans" id="plans">
      <div className="tw-section-head tw-head-left tw-landing-plans-head">
        <div>
          <span className="tw-kicker tw-kicker-dark">Plans</span>
          <h2>Pick a plan. Start with 30 days free.</h2>
        </div>
        <BillingToggle yearly={state.yearly} setYearly={setYearly} />
      </div>
      <PlanGrid />
    </section>
  );
}
