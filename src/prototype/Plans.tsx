"use client";
import { useState, type FormEvent } from "react";
import { BRAND_NAME } from "@/lib/config";
import { ArrowLeft, ArrowRight, Card, Check, Lock, Minus, Plus, Qr, Sparkle } from "./icons";
import { WalletPass } from "./phone";
import { BillingToggle, PLANS, SiteFooter, SiteNav, planPrice, type Plan } from "./site";
import { useStore } from "./store";

const COMPARE: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: "Apple Wallet punch card", values: [true, true, true] },
  { label: "Countertop QR stand", values: ["1", "1 per location", "1 per location"] },
  { label: "Staff scanner (any phone or tablet)", values: [true, true, true] },
  { label: "Owner dashboard + monthly recap", values: [true, true, true] },
  { label: "Pass update messages", values: [false, true, true] },
  { label: "Comeback offers for lapsed guests", values: [false, true, true] },
  { label: "In-person staff training", values: [false, true, true] },
  { label: "Stamps count at every location", values: [false, false, true] },
  { label: "POS connection for exact revenue", values: [false, false, true] },
];

type Step = "choose" | "checkout" | "done";

export default function Plans() {
  const { state, setView } = useStore();
  const [yearly, setYearly] = useState(false);
  const [plan, setPlan] = useState<Plan>(PLANS[1]);
  const [step, setStep] = useState<Step>("choose");

  const start = (p: Plan) => {
    setPlan(p);
    setStep("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="tw-mkt">
      <SiteNav />

      {step === "choose" ? (
        <>
          <header className="tw-plans-hero">
            <span className="tw-eyebrow">Plans</span>
            <h1>
              Pick a plan. <em>Start with 30 days free.</em>
            </h1>
            <p>Every plan includes the countertop QR stand, setup at your shop, and staff training. Cancel any time.</p>
            <BillingToggle yearly={yearly} setYearly={setYearly} />
          </header>

          <section className="tw-section tw-section-tight">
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
                  <button className={`tw-pill ${p.featured ? "tw-pill-gold" : "tw-pill-dark"} tw-pill-block`} onClick={() => start(p)}>
                    Start {p.name}
                  </button>
                </article>
              ))}
            </div>
            <p className="tw-fineprint">Prototype pricing, for discussion. Yearly shows the per-month price when billed yearly.</p>
          </section>

          <section className="tw-section tw-section-tight">
            <div className="tw-compare">
              <div className="tw-compare-row tw-compare-head">
                <span>Compare plans</span>
                {PLANS.map((p) => (
                  <span key={p.id}>{p.name}</span>
                ))}
              </div>
              {COMPARE.map((row) => (
                <div key={row.label} className="tw-compare-row">
                  <span>{row.label}</span>
                  {row.values.map((v, i) => (
                    <span key={i} className="tw-compare-cell">
                      {v === true ? <Check size={16} /> : v === false ? <span className="tw-dash-mark">–</span> : v}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {step === "checkout" ? (
        <Checkout
          plan={plan}
          yearly={yearly}
          setYearly={setYearly}
          onBack={() => setStep("choose")}
          onDone={() => {
            setStep("done");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      ) : null}

      {step === "done" ? (
        <section className="tw-done">
          <span className="tw-done-icon">
            <Check size={28} />
          </span>
          <h1>
            Welcome to {BRAND_NAME}, <em>{state.design.business || "friend"}.</em>
          </h1>
          <p>
            Your 30-day {plan.name} pilot has started. Here&rsquo;s what happens next:
          </p>
          <ol className="tw-done-steps">
            <li>
              <span>1</span> We ship your countertop QR stand (2–3 days).
            </li>
            <li>
              <span>2</span> We visit to set up your pass design and train your team.
            </li>
            <li>
              <span>3</span> Guests start scanning. You watch it in your dashboard.
            </li>
          </ol>
          <div className="tw-hero-actions">
            <button className="tw-pill tw-pill-dark tw-pill-lg" onClick={() => setView("dashboard")}>
              Open your dashboard <ArrowRight size={16} />
            </button>
          </div>
        </section>
      ) : null}

      <SiteFooter />
    </div>
  );
}

function Checkout({
  plan,
  yearly,
  setYearly,
  onBack,
  onDone,
}: {
  plan: Plan;
  yearly: boolean;
  setYearly: (v: boolean) => void;
  onBack: () => void;
  onDone: () => void;
}) {
  const { state, setDesign } = useStore();
  const d = state.design;
  const [business, setBusiness] = useState(d.business);
  const [email, setEmail] = useState("rina@matchaandcrumb.example");
  const [locations, setLocations] = useState(1);
  const [paying, setPaying] = useState(false);
  const monthly = planPrice(plan, yearly) * locations;
  const ok = business.trim() && /.+@.+\..+/.test(email);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    setPaying(true);
    setTimeout(onDone, 1100);
  };

  return (
    <section className="tw-checkout">
      <button className="tw-back" onClick={onBack}>
        <ArrowLeft size={16} /> All plans
      </button>
      <div className="tw-checkout-grid">
        <form className="tw-checkout-form" onSubmit={submit}>
          <h1>
            Start your <em>{plan.name}</em> pilot
          </h1>
          <p className="tw-checkout-sub">30 days free, then billed {yearly ? "yearly" : "monthly"}. Cancel any time before the pilot ends.</p>

          <div className="tw-fieldset">
            <h3>Your business</h3>
            <label>
              Business name
              <input
                value={business}
                onChange={(e) => {
                  setBusiness(e.target.value);
                  setDesign({ business: e.target.value.slice(0, 32) });
                }}
              />
            </label>
            <label>
              Owner email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <div className="tw-field-row">
              <span>Locations</span>
              <div className="tw-stepper">
                <button type="button" onClick={() => setLocations(Math.max(1, locations - 1))} aria-label="Fewer locations">
                  <Minus size={14} />
                </button>
                <strong>{locations}</strong>
                <button type="button" onClick={() => setLocations(Math.min(plan.id === "collective" ? 3 : 10, locations + 1))} aria-label="More locations">
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="tw-fieldset">
            <h3>Payment</h3>
            <div className="tw-demo-note">
              <Lock size={14} /> Demo checkout: the card below is a test number. Nothing is charged or sent anywhere.
            </div>
            <label>
              Card number
              <div className="tw-card-input">
                <Card size={16} />
                <input value="4242 4242 4242 4242" readOnly aria-readonly />
              </div>
            </label>
            <div className="tw-field-2">
              <label>
                Expiry
                <input value="12 / 29" readOnly aria-readonly />
              </label>
              <label>
                CVC
                <input value="123" readOnly aria-readonly />
              </label>
            </div>
          </div>

          <button className="tw-pill tw-pill-dark tw-pill-lg tw-pill-block" disabled={!ok || paying}>
            {paying ? "Starting your pilot…" : "Start 30-day pilot · $0 today"}
          </button>
        </form>

        <aside className="tw-summary">
          <div className="tw-summary-head">
            <span className="tw-logo-dot">
              <Qr size={14} />
            </span>
            <div>
              <strong>{BRAND_NAME} {plan.name}</strong>
              <span>{plan.blurb}</span>
            </div>
          </div>
          <div className="tw-summary-pass">
            <span className="tw-summary-label">Your card design</span>
            <WalletPass stamps={Math.max(1, d.stamps - 2)} shopName={d.business} rewardName={d.reward} total={d.stamps} finish={d.finish} memberName="Guest" compact />
          </div>
          <BillingToggle yearly={yearly} setYearly={setYearly} />
          <div className="tw-summary-lines">
            <div>
              <span>
                {plan.name} × {locations} location{locations > 1 ? "s" : ""}
              </span>
              <span>${monthly}/mo</span>
            </div>
            <div>
              <span>
                {d.stand === "brass" ? "Brushed brass" : "Matte black"} QR stand{locations > 1 ? "s" : ""}
              </span>
              <span>Included</span>
            </div>
            <div>
              <span>Setup visit + staff training</span>
              <span>Included</span>
            </div>
            <div className="tw-summary-sage">
              <span>30-day pilot</span>
              <span>Free</span>
            </div>
          </div>
          <div className="tw-summary-total">
            <span>Due today</span>
            <strong>$0.00</strong>
          </div>
          <p className="tw-summary-after">
            Then ${yearly ? monthly * 12 : monthly}
            {yearly ? "/yr" : "/mo"} after your pilot.
          </p>
          <ul className="tw-summary-features">
            {plan.features.map((f) => (
              <li key={f}>
                <Check size={14} /> {f}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
