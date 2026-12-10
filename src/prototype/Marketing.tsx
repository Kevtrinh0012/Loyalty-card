"use client";
import { useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Arrow, ArrowRight, Bell, Check, Chevron, Nfc, Pin, Sparkle } from "./icons";
import { IPhone, WalletPass } from "./phone";
import { useStore } from "./store";

const PLANS = [
  {
    name: "Starter",
    price: 49,
    blurb: "One location, everything you need to bring regulars back.",
    features: ["Apple Wallet punch card", "1 NFC counter stand included", "Lock-screen walk-by reminders", "Owner dashboard + monthly recap"],
  },
  {
    name: "Studio",
    price: 79,
    featured: true,
    blurb: "For busy cafes that want to win back quiet regulars.",
    features: ["Everything in Starter", "Geofence nudge campaigns", "Comeback offers for lapsed guests", "In-person staff training"],
  },
  {
    name: "Collective",
    price: 149,
    blurb: "Up to 3 locations on one pass, one dashboard.",
    features: ["Everything in Studio", "Multi-location stamps", "Per-location analytics", "Priority setup visit"],
  },
];

const FAQ = [
  {
    q: "Do my customers need to download an app?",
    a: "No. Tapping the stand opens a short sign-up, then one tap adds the card to Apple Wallet. It lives next to their boarding passes and payment cards.",
  },
  {
    q: "How does the walk-by reminder work?",
    a: "Each pass carries your store's location. When a customer is close by, iPhone can show the pass on the lock screen. You can also send a nudge from the dashboard.",
  },
  {
    q: "Can someone fake stamps by saving the tap link?",
    a: `${BRAND_NAME} stands use secure NFC tags that change their code on every tap, so a copied link stops working.`,
  },
  {
    q: "What do I need at the counter?",
    a: "Just the stand we send you. No reader, no POS integration, no Wi‑Fi. We set it up with your team in person.",
  },
];

export default function Marketing() {
  const { state, setView } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [annual, setAnnual] = useState(false);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="tw-mkt">
      <nav className="tw-nav">
        <a className="tw-wordmark" href="#top" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: "smooth" }))}>
          <span className="tw-logo-dot">
            <Nfc size={14} />
          </span>
          {BRAND_NAME}
        </a>
        <div className="tw-nav-links">
          <button onClick={() => scrollTo("how")}>How It Works</button>
          <button onClick={() => setView("customer")}>Live Demo</button>
          <button onClick={() => scrollTo("pricing")}>Pricing</button>
          <button onClick={() => scrollTo("faq")}>FAQ</button>
        </div>
        <div className="tw-nav-cta">
          <button className="tw-pill tw-pill-ghost" onClick={() => setView("dashboard")}>
            Log In
          </button>
          <button className="tw-pill tw-pill-dark" onClick={() => scrollTo("pricing")}>
            Get Started
          </button>
        </div>
      </nav>

      <header className="tw-hero" id="top">
        <span className="tw-eyebrow">
          <span className="tw-dot-live" /> NFC + Apple Wallet loyalty for independent cafes
        </span>
        <h1 className="tw-hero-title">
          One tap to their Wallet.
          <br />
          <em>A gentle nudge</em> when they walk by.
        </h1>
        <p className="tw-hero-sub">
          Guests tap your countertop stand to add a punch card to Apple Wallet with no app to download, tap again at checkout
          to collect stamps, and get a lock-screen reminder the next time they pass your door.
        </p>
        <div className="tw-hero-actions">
          <button className="tw-pill tw-pill-dark tw-pill-lg" onClick={() => setView("customer")}>
            Try the live demo <ArrowRight size={16} />
          </button>
        </div>

        <div className="tw-hero-stage">
          {/* floating moments around the phone */}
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
              <Nfc size={14} />
            </span>
            <div className="tw-photo-caption">
              <strong>Matcha &amp; Crumb</strong>
              <span>Capitol Hill · 0.1 mi</span>
            </div>
          </div>

          <div className="tw-bubble tw-bubble-notif">
            <div className="tw-notif-icon">
              <Bell size={16} />
            </div>
            <div>
              <div className="tw-notif-head">
                <strong>Matcha &amp; Crumb</strong> <span>• now</span>
              </div>
              <p>You&rsquo;re 150ft away! 1 stamp away from your free Ceremonial Matcha Latte.</p>
            </div>
          </div>

          <div className="tw-bubble tw-bubble-tap">
            <span className="tw-tap-ring">
              <Nfc size={18} />
            </span>
            <div>
              <div className="tw-tap-title">NFC Tap Detected</div>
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

          <IPhone className="tw-hero-phone">
            <div className="tw-hero-screen">
              <div className="tw-wallet-title">
                <span>Wallet</span>
                <span className="tw-wallet-plus">+</span>
              </div>
              <WalletPass stamps={state.stamps} tapCount={state.tapCount} />
              <div className="tw-hero-under">
                <span className="tw-hero-under-ico">
                  <Nfc size={16} />
                </span>
                Hold near the counter stand
              </div>
            </div>
          </IPhone>
        </div>
      </header>

      <section className="tw-section" id="how">
        <div className="tw-section-head">
          <span className="tw-eyebrow">How it works</span>
          <h2>
            Tap. Stamp. <em>Return.</em>
          </h2>
          <p>Three moments, zero friction. Your guests already carry everything they need.</p>
        </div>
        <div className="tw-bento">
          <article className="tw-bento-card tw-bento-a">
            <span className="tw-step">01</span>
            <h3>Tap the stand, join in Wallet</h3>
            <p>Guests hold their iPhone to your counter stand. Their punch card drops straight into Apple Wallet with no app and no paper.</p>
            <div className="tw-bento-visual tw-visual-stand" aria-hidden>
              <div className="tw-stand">
                <div className="tw-stand-face">
                  <Nfc size={26} />
                  <span>Tap to join</span>
                </div>
              </div>
              <div className="tw-ripple-demo">
                <span />
                <span />
                <span />
              </div>
            </div>
          </article>
          <article className="tw-bento-card tw-bento-b">
            <span className="tw-step">02</span>
            <h3>Tap at checkout to collect stamps</h3>
            <p>Every visit is one tap. Staff never touch a stamp pad or a scanner.</p>
            <div className="tw-mini-stamps" aria-hidden>
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} className={i < 6 ? "is-on" : ""} />
              ))}
            </div>
          </article>
          <article className="tw-bento-card tw-bento-c tw-dark">
            <span className="tw-step">03</span>
            <h3>Walk nearby, get a lock-screen reminder</h3>
            <p>When a regular passes your door, their pass surfaces on the lock screen: one stamp to go.</p>
            <div className="tw-mini-notif" aria-hidden>
              <Pin size={14} /> Matcha &amp; Crumb is nearby
            </div>
          </article>
          <article className="tw-bento-card tw-bento-d">
            <div className="tw-stat-row">
              <div>
                <strong>0</strong>
                <span>apps to download</span>
              </div>
              <div>
                <strong>~3s</strong>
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
          <p>Start with a 30-day pilot. We install the stand and train your team in person.</p>
          <div className="tw-toggle" role="group" aria-label="Billing period">
            <button className={!annual ? "is-on" : ""} onClick={() => setAnnual(false)}>
              Monthly
            </button>
            <button className={annual ? "is-on" : ""} onClick={() => setAnnual(true)}>
              Yearly <span className="tw-save">2 months free</span>
            </button>
          </div>
        </div>
        <div className="tw-plans">
          {PLANS.map((p) => {
            const price = annual ? Math.round((p.price * 10) / 12) : p.price;
            return (
              <article key={p.name} className={`tw-plan ${p.featured ? "tw-dark" : ""}`}>
                {p.featured ? (
                  <span className="tw-plan-flag">
                    <Sparkle size={12} /> Most popular
                  </span>
                ) : null}
                <h3>{p.name}</h3>
                <p className="tw-plan-blurb">{p.blurb}</p>
                <div className="tw-plan-price">
                  ${price}
                  <span>/mo per location</span>
                </div>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>
                      <Check size={15} /> {f}
                    </li>
                  ))}
                </ul>
                <button className={`tw-pill ${p.featured ? "tw-pill-gold" : "tw-pill-dark"} tw-pill-block`} onClick={() => setView("dashboard")}>
                  Start 30-day pilot
                </button>
              </article>
            );
          })}
        </div>
        <p className="tw-fineprint">Prototype pricing, for discussion. Yearly shows the per-month price when billed yearly.</p>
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
          Bring your regulars back, <em>one tap at a time.</em>
        </h2>
        <div className="tw-hero-actions">
          <button className="tw-pill tw-pill-gold tw-pill-lg" onClick={() => setView("dashboard")}>
            See the merchant dashboard <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <footer className="tw-footer">
        <span className="tw-wordmark">
          <span className="tw-logo-dot">
            <Nfc size={14} />
          </span>
          {BRAND_NAME}
        </span>
        <span>© 2026 {BRAND_NAME}. Prototype with made-up data.</span>
      </footer>
    </div>
  );
}
