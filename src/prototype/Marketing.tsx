"use client";
import { useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Arrow, ArrowRight, Check, Chevron, Pin, Qr, Scan, Sparkle, Wallet } from "./icons";
import { IPhone, QrCode, WalletPass } from "./phone";
import { PLANS, SiteFooter, SiteNav, planPrice } from "./site";
import { useStore } from "./store";

const FAQ = [
  {
    q: "Do my customers need to download an app?",
    a: "No. They scan the QR code on your counter with their iPhone camera, and one tap adds your punch card to Apple Wallet. It sits next to their boarding passes and payment cards.",
  },
  {
    q: "How do stamps get added?",
    a: `At checkout, your staff open the ${BRAND_NAME} scanner on any phone or tablet and scan the QR code on the guest's Wallet pass. The stamp shows up on their pass a moment later.`,
  },
  {
    q: "Can someone fake stamps?",
    a: "Stamps are only added when your staff scan the guest's pass at checkout. Scanning the counter QR code only adds a card, never a stamp.",
  },
  {
    q: "What do I need at the counter?",
    a: "The QR stand we send you, plus any phone or tablet your staff already use. No reader, no new hardware, no POS change. We set it up with your team in person.",
  },
];

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Marketing() {
  const { state, setView } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [yearly, setYearly] = useState(false);

  return (
    <div className="tw-mkt">
      <SiteNav onHowItWorks={() => scrollToSection("how")} onFaq={() => scrollToSection("faq")} />

      <header className="tw-hero" id="top">
        <span className="tw-eyebrow">
          <span className="tw-dot-live" /> QR + Apple Wallet loyalty for independent cafes
        </span>
        <h1 className="tw-hero-title">
          Scan once.
          <br />
          <em>It lives in their Wallet.</em>
        </h1>
        <p className="tw-hero-sub">
          Guests scan the QR code on your counter to add your punch card to Apple Wallet, with no app to download. At checkout,
          your staff scan the pass and the new stamp appears on their phone.
        </p>
        <div className="tw-hero-actions">
          <button className="tw-pill tw-pill-dark tw-pill-lg" onClick={() => setView("plans")}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>
        <button className="tw-hero-link" onClick={() => setView("customer")}>
          or try the live demo
        </button>

        <div className="tw-hero-stage">
          <div className="tw-bubble tw-bubble-photo">
            <div className="tw-photo" aria-hidden>
              <div className="tw-photo-window" />
              <div className="tw-photo-cup">
                <div className="tw-photo-latte" />
              </div>
              <div className="tw-photo-plate" />
            </div>
            <span className="tw-photo-chip">
              <Pin size={14} />
            </span>
            <span className="tw-photo-chip tw-photo-chip-b">
              <Qr size={14} />
            </span>
            <div className="tw-photo-caption">
              <strong>Matcha &amp; Crumb</strong>
              <span>Capitol Hill · Seattle</span>
            </div>
          </div>

          <div className="tw-bubble tw-bubble-notif">
            <div className="tw-notif-icon">
              <Wallet size={16} />
            </div>
            <div>
              <div className="tw-notif-head">
                <strong>Matcha &amp; Crumb</strong> <span>• Wallet · now</span>
              </div>
              <p>Stamp added: 7 of 8. One more for your free Ceremonial Matcha Latte.</p>
            </div>
          </div>

          <div className="tw-bubble tw-bubble-tap">
            <span className="tw-tap-ring">
              <Scan size={18} />
            </span>
            <div>
              <div className="tw-tap-title">QR Scanned at Checkout</div>
              <div className="tw-tap-sub">
                <Check size={13} /> +1 Stamp Added
              </div>
            </div>
          </div>

          <div className="tw-bubble tw-bubble-metric">
            <div className="tw-metric-kicker">Repeat visits</div>
            <div className="tw-metric-big">
              +34%
              <span className="tw-metric-arrow">
                <Arrow size={14} />
              </span>
            </div>
            <div className="tw-metric-bars" aria-hidden>
              {[30, 42, 38, 55, 61, 74, 88].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} className={i === 6 ? "is-on" : ""} />
              ))}
            </div>
          </div>

          <IPhone className="tw-hero-phone" dark>
            <div className="tw-hero-screen tw-wallet-dark">
              <div className="tw-wallet-title">
                <span>Wallet</span>
                <span className="tw-wallet-plus">+</span>
              </div>
              <WalletPass stamps={state.stamps} scanCount={state.scanCount} />
            </div>
          </IPhone>
        </div>
      </header>

      <section className="tw-section" id="how">
        <div className="tw-section-head">
          <span className="tw-eyebrow">How it works</span>
          <h2>
            Scan. Stamp. <em>Return.</em>
          </h2>
          <p>Three moments, zero friction. Your guests already carry everything they need.</p>
        </div>
        <div className="tw-bento">
          <article className="tw-bento-card tw-bento-a">
            <span className="tw-step">01</span>
            <h3>Scan the counter QR, add to Apple Wallet</h3>
            <p>Guests point their iPhone camera at your countertop stand. One tap on &ldquo;Add&rdquo; and the punch card is in Apple Wallet. No app, no paper.</p>
            <div className="tw-bento-visual tw-visual-stand" aria-hidden>
              <div className="tw-stand">
                <div className="tw-stand-face">
                  <span className="tw-stand-qr">
                    <QrCode value="https://tapwell.example/j/matcha-crumb" size={70} />
                  </span>
                  <span>Scan to join</span>
                </div>
              </div>
            </div>
          </article>
          <article className="tw-bento-card tw-bento-b">
            <span className="tw-step">02</span>
            <h3>Show the pass at checkout</h3>
            <p>Staff scan the QR code on the guest&rsquo;s Wallet pass with any phone or tablet. The stamp lands on the pass in seconds.</p>
            <div className="tw-mini-stamps" aria-hidden>
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} className={i < 6 ? "is-on" : ""} />
              ))}
            </div>
          </article>
          <article className="tw-bento-card tw-bento-c tw-dark">
            <span className="tw-step">03</span>
            <h3>Come back for the reward</h3>
            <p>Every time they open Wallet, the card shows how close they are. The free drink unlocks on the pass by itself.</p>
            <div className="tw-mini-notif" aria-hidden>
              <Sparkle size={14} /> Reward unlocked · Free Signature Drink
            </div>
          </article>
          <article className="tw-bento-card tw-bento-d">
            <div className="tw-stat-row">
              <div>
                <strong>0</strong>
                <span>apps to download</span>
              </div>
              <div>
                <strong>~10s</strong>
                <span>to join at the counter</span>
              </div>
              <div>
                <strong>1</strong>
                <span>dashboard for every location</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="tw-section" id="pricing">
        <div className="tw-section-head">
          <span className="tw-eyebrow">Pricing</span>
          <h2>
            Simple plans, <em>no contracts.</em>
          </h2>
          <p>Start with a 30-day pilot. We install the QR stand and train your team in person.</p>
          <BillingToggle yearly={yearly} setYearly={setYearly} />
        </div>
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
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={15} /> {f}
                  </li>
                ))}
              </ul>
              <button className={`tw-pill ${p.featured ? "tw-pill-gold" : "tw-pill-dark"} tw-pill-block`} onClick={() => setView("plans")}>
                Get Started
              </button>
            </article>
          ))}
        </div>
        <p className="tw-fineprint">
          <button onClick={() => setView("plans")}>Compare plans in detail →</button>
        </p>
      </section>

      <section className="tw-section tw-section-narrow" id="faq">
        <div className="tw-section-head">
          <span className="tw-eyebrow">FAQ</span>
          <h2>Good questions</h2>
        </div>
        <div className="tw-faq">
          {FAQ.map((f, i) => (
            <div key={f.q} className={`tw-faq-item ${openFaq === i ? "is-open" : ""}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                {f.q}
                <Chevron size={18} />
              </button>
              {openFaq === i ? <p>{f.a}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="tw-cta-band">
        <h2>
          Bring your regulars back, <em>one scan at a time.</em>
        </h2>
        <div className="tw-hero-actions">
          <button className="tw-pill tw-pill-gold tw-pill-lg" onClick={() => setView("plans")}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <SiteFooter onHowItWorks={() => scrollToSection("how")} />
    </div>
  );
}

export function BillingToggle({ yearly, setYearly }: { yearly: boolean; setYearly: (v: boolean) => void }) {
  return (
    <div className="tw-toggle" role="group" aria-label="Billing period">
      <button className={!yearly ? "is-on" : ""} onClick={() => setYearly(false)}>
        Monthly
      </button>
      <button className={yearly ? "is-on" : ""} onClick={() => setYearly(true)}>
        Yearly <span className="tw-save">2 months free</span>
      </button>
    </div>
  );
}
