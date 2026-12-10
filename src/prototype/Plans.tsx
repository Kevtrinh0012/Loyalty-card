"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BRAND_NAME } from "@/lib/config";
import { ArrowLeft, ArrowRight, Card, Check, Lock, Minus, Pin, Plus, Qr, Sparkle, Truck } from "./icons";
import { IPhone, WalletDeck, WalletHeader, WalletPass, type PassFinish } from "./phone";
import { BillingToggle, PLANS, SiteFooter, SiteNav, planPrice, type Plan } from "./site";
import { useStore, type Design } from "./store";

const COMPARE: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: "Apple Wallet punch card", values: [true, true, true] },
  { label: "Printable Join QR (PDF & PNG)", values: [true, true, true] },
  { label: "Countertop QR stand", values: ["Add-on · free yearly", "Add-on · free yearly", "Add-on · free yearly"] },
  { label: "Staff scanner in the browser", values: [true, true, true] },
  { label: "In-person setup + staff training", values: ["Free", "Free", "Free"] },
  { label: "Owner dashboard + monthly recap", values: [true, true, true] },
  { label: "Lock-screen messages to all guests", values: [false, true, true] },
  { label: "Comeback offers for lapsed guests", values: [false, true, true] },
  { label: "Stamps count at every location", values: [false, false, true] },
  { label: "POS connection for exact revenue", values: [false, false, true] },
];

type StandId = "diy" | "acrylic" | "walnut" | "brass";
const STANDS: { id: StandId; name: string; note: string; price: number }[] = [
  { id: "diy", name: "Print / display your own QR", note: "PDF & PNG, ready to print or show on a screen", price: 0 },
  { id: "acrylic", name: "Matte acrylic countertop QR stand", note: "Clean, frosted, wipes clean", price: 29 },
  { id: "walnut", name: "Engraved walnut wood QR stand", note: "Laser-engraved with your name", price: 39 },
  { id: "brass", name: "Brushed brass / metal QR stand", note: "Heavy base, made to last", price: 49 },
];
const SHIPPING = 7;

/** Simulated address autocomplete: a few real-looking Seattle results with coordinates. */
const ADDRESSES: { line: string; lat: number; lng: number }[] = [
  { line: "412 Broadway E, Seattle, WA 98102", lat: 47.6231, lng: -122.3208 },
  { line: "412 Broad St, Seattle, WA 98109", lat: 47.6194, lng: -122.3493 },
  { line: "1412 Pike Pl, Seattle, WA 98101", lat: 47.6094, lng: -122.3418 },
  { line: "4120 Fremont Ave N, Seattle, WA 98103", lat: 47.6573, lng: -122.3502 },
  { line: "2101 E Union St, Seattle, WA 98122", lat: 47.6129, lng: -122.3035 },
];

const COLORS: { id: PassFinish; label: string }[] = [
  { id: "navy", label: "Midnight Navy & Gold" },
  { id: "forest", label: "Deep Forest Green" },
  { id: "espresso", label: "Espresso" },
  { id: "slate", label: "Slate" },
];

type Step = "choose" | "checkout" | "customize";

const money = (n: number) => `$${n.toFixed(2)}`;

export default function Plans() {
  const [yearly, setYearly] = useState(false);
  const [plan, setPlan] = useState<Plan>(PLANS[1]);
  const [step, setStep] = useState<Step>("choose");

  const goTo = (s: Step) => {
    setStep(s);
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
            <p>Every plan includes free in-person setup and staff training. Print your Join QR for free, or add a countertop stand.</p>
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
                  {yearly ? <span className="tw-plan-yearly">Billed ${planPrice(p, yearly) * 12}/yr · acrylic stand free</span> : null}
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>
                        <Check size={15} /> {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`tw-pill ${p.featured ? "tw-pill-gold" : "tw-pill-dark"} tw-pill-block`}
                    onClick={() => {
                      setPlan(p);
                      goTo("checkout");
                    }}
                  >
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
                    <span key={i} className={`tw-compare-cell ${v === "Free" ? "is-free" : ""}`}>
                      {v === true ? <Check size={16} /> : v === false ? <span className="tw-dash-mark">–</span> : v}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {step === "checkout" ? <Checkout plan={plan} yearly={yearly} setYearly={setYearly} onBack={() => goTo("choose")} onDone={() => goTo("customize")} /> : null}

      {step === "customize" ? <Customize plan={plan} /> : null}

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
  const [business, setBusiness] = useState(state.design.business);
  const [email, setEmail] = useState("rina@matchaandcrumb.example");
  const [address, setAddress] = useState("");
  const [pinned, setPinned] = useState<(typeof ADDRESSES)[number] | null>(null);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [locations, setLocations] = useState(1);
  const [stand, setStand] = useState<StandId>("diy");
  const [paying, setPaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const q = address.trim().toLowerCase();
  const suggestions = ADDRESSES.filter((a) => !q || a.line.toLowerCase().includes(q)).slice(0, 4);

  const standInfo = STANDS.find((s) => s.id === stand)!;
  const standFree = stand === "acrylic" && yearly;
  const standEach = standFree ? 0 : standInfo.price;
  const physical = stand !== "diy";
  const standTotal = standEach * locations;
  const shipping = physical ? SHIPPING : 0;
  const dueToday = standTotal + shipping;
  const monthly = planPrice(plan, yearly) * locations;
  const after = yearly ? monthly * 12 : monthly;

  const ok = !!business.trim() && /.+@.+\..+/.test(email) && !!pinned;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    setPaying(true);
    timer.current = setTimeout(onDone, 1100);
  };

  return (
    <section className="tw-checkout">
      <button className="tw-back" onClick={onBack}>
        <ArrowLeft size={16} /> All plans
      </button>
      <OnboardSteps step={1} />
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
            <div className="tw-address">
              <label>
                <span>
                  Business street address <span className="tw-req">Required</span>
                </span>
                <div className={`tw-card-input ${pinned ? "is-pinned" : ""}`}>
                  <Pin size={16} />
                  <input
                    value={address}
                    placeholder="Start typing, e.g. 412 Broadway E"
                    onFocus={() => setSuggestOpen(true)}
                    onBlur={() => setTimeout(() => setSuggestOpen(false), 120)}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setPinned(null);
                      setSuggestOpen(true);
                    }}
                    aria-autocomplete="list"
                  />
                </div>
              </label>
              {suggestOpen && !pinned ? (
                <div className="tw-suggest" role="listbox">
                  {suggestions.length ? (
                    suggestions.map((a) => (
                      <button
                        type="button"
                        key={a.line}
                        role="option"
                        aria-selected={false}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setAddress(a.line);
                          setPinned(a);
                          setSuggestOpen(false);
                        }}
                      >
                        <Pin size={14} /> {a.line}
                      </button>
                    ))
                  ) : (
                    <span className="tw-suggest-empty">No match yet. Try &ldquo;412 Broadway E&rdquo;.</span>
                  )}
                </div>
              ) : null}
              {pinned ? (
                <div className="tw-pinned">
                  <span className="tw-pinned-map" aria-hidden>
                    <Pin size={18} />
                  </span>
                  <div>
                    <strong>Location pinned</strong>
                    <span>
                      {pinned.lat.toFixed(4)}° N, {Math.abs(pinned.lng).toFixed(4)}° W · saved to your pass so it shows the right shop
                    </span>
                  </div>
                </div>
              ) : (
                <p className="tw-field-help">We save your shop&rsquo;s coordinates to the pass and use this address to schedule your free setup visit.</p>
              )}
            </div>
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
            <h3>Countertop QR stand</h3>
            <p className="tw-field-help">Optional. Your Join QR is always free to print or display.</p>
            <div className="tw-stands" role="radiogroup" aria-label="QR stand">
              {STANDS.map((s) => {
                const free = s.price === 0 || (s.id === "acrylic" && yearly);
                return (
                  <button
                    type="button"
                    key={s.id}
                    role="radio"
                    aria-checked={stand === s.id}
                    className={`tw-stand-opt ${stand === s.id ? "is-on" : ""}`}
                    onClick={() => setStand(s.id)}
                  >
                    <span className="tw-radio" />
                    <span className="tw-stand-opt-text">
                      <strong>{s.name}</strong>
                      <small>{s.note}</small>
                    </span>
                    <span className={`tw-stand-opt-price ${free ? "is-free" : ""}`}>
                      {s.price === 0 ? (
                        "$0 · Free"
                      ) : free ? (
                        <>
                          <s>+${s.price}</s> FREE
                        </>
                      ) : (
                        `+$${s.price}`
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {!yearly ? (
              <button type="button" className="tw-yearly-nudge" onClick={() => setYearly(true)}>
                <Sparkle size={14} /> Switch to yearly: 2 months free and the acrylic stand is on us
              </button>
            ) : null}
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

          <button className="tw-pill tw-pill-gold tw-pill-lg tw-pill-block" disabled={!ok || paying}>
            {paying ? "Starting your pilot…" : `Start 30-day pilot · ${money(dueToday)} today`}
          </button>
          {!pinned ? <p className="tw-field-help tw-center">Pick your business address to continue.</p> : null}
        </form>

        <aside className="tw-summary">
          <div className="tw-summary-head">
            <span className="tw-logo-dot">
              <Qr size={14} />
            </span>
            <div>
              <strong>
                {BRAND_NAME} {plan.name}
              </strong>
              <span>{plan.blurb}</span>
            </div>
          </div>
          <BillingToggle yearly={yearly} setYearly={setYearly} />
          <div className="tw-summary-lines">
            <div>
              <span>
                {plan.name} × {locations} location{locations > 1 ? "s" : ""}
              </span>
              <span>
                ${monthly}/mo{yearly ? " · billed yearly" : ""}
              </span>
            </div>
            <div>
              <span>{physical ? `${standInfo.name.replace(/^./, (c) => c.toUpperCase())}${locations > 1 ? ` × ${locations}` : ""}` : "Join QR (print your own)"}</span>
              <span className={standEach === 0 ? "tw-free" : ""}>{standEach === 0 ? "Free" : money(standTotal)}</span>
            </div>
            {physical ? (
              <div>
                <span>
                  <Truck size={14} /> Shipping
                </span>
                <span>{money(SHIPPING)}</span>
              </div>
            ) : null}
            <div>
              <span>In-person setup &amp; staff training</span>
              <span className="tw-free">Free ($0)</span>
            </div>
            <div>
              <span>30-day pilot</span>
              <span className="tw-free">Free</span>
            </div>
          </div>
          <div className="tw-summary-total">
            <span>Due today</span>
            <strong>{money(dueToday)}</strong>
          </div>
          <div className="tw-summary-after">
            <span>After 30-day pilot</span>
            <strong>
              ${after.toLocaleString("en-US")}
              {yearly ? "/yr" : "/mo"}
            </strong>
          </div>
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

function OnboardSteps({ step }: { step: 1 | 2 }) {
  return (
    <ol className="tw-onboard-steps">
      <li className={step === 1 ? "is-on" : "is-done"}>
        <span>{step > 1 ? <Check size={13} /> : 1}</span> Plan &amp; checkout
      </li>
      <li className={step === 2 ? "is-on" : ""}>
        <span>2</span> Customize your pass
      </li>
      <li>
        <span>3</span> Open dashboard
      </li>
    </ol>
  );
}

function Customize({ plan }: { plan: Plan }) {
  const { state, finishOnboarding } = useStore();
  const [d, setD] = useState<Design>(state.design);
  const set = (patch: Partial<Design>) => setD((prev) => ({ ...prev, ...patch }));

  return (
    <section className="tw-checkout tw-customize">
      <OnboardSteps step={2} />
      <div className="tw-checkout-grid">
        <div className="tw-checkout-form">
          <span className="tw-badge-green">
            <Check size={12} /> {plan.name} pilot started
          </span>
          <h1>
            Customize your <em>pass</em>
          </h1>
          <p className="tw-checkout-sub">This is the card your guests save to Apple Wallet. You can change it later in Settings.</p>

          <div className="tw-fieldset">
            <label>
              Business name
              <input value={d.business} maxLength={32} onChange={(e) => set({ business: e.target.value })} />
            </label>

            <div className="tw-field-block">
              <span className="tw-field-label">Brand color</span>
              <div className="tw-color-opts">
                {COLORS.map((c) => (
                  <button type="button" key={c.id} className={`tw-color-opt ${d.finish === c.id ? "is-on" : ""}`} onClick={() => set({ finish: c.id })} aria-pressed={d.finish === c.id}>
                    <span className={`tw-chip tw-chip-${c.id}`} />
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tw-field-block">
              <span className="tw-field-label">Stamps required</span>
              <div className="tw-seg">
                {([6, 8, 10] as const).map((n) => (
                  <button type="button" key={n} className={d.stamps === n ? "is-on" : ""} onClick={() => set({ stamps: n })} aria-pressed={d.stamps === n}>
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <label>
              Reward name
              <input value={d.reward} maxLength={40} onChange={(e) => set({ reward: e.target.value })} />
            </label>
          </div>

          <button
            className="tw-pill tw-pill-gold tw-pill-lg tw-pill-block"
            disabled={!d.business.trim() || !d.reward.trim()}
            onClick={() => finishOnboarding({ ...d, business: d.business.trim(), reward: d.reward.trim() })}
          >
            Finish &amp; Open Dashboard <ArrowRight size={16} />
          </button>
          <p className="tw-field-help tw-center">Next: your countertop Join QR and the staff scanner are ready in the dashboard.</p>
        </div>

        <aside className="tw-customize-preview">
          <span className="tw-summary-label">Live Apple Wallet preview</span>
          <IPhone pro dark className="tw-customize-phone">
            <div className="tw-wallet">
              <WalletHeader />
              <div className="tw-wallet-front">
                <WalletPass
                  stamps={d.stamps - 2}
                  shopName={d.business}
                  rewardName={d.reward}
                  total={d.stamps}
                  finish={d.finish}
                  memberName="Guest"
                  passId="TW-PREVIEW-0001"
                />
              </div>
              <WalletDeck />
            </div>
          </IPhone>
        </aside>
      </div>
    </section>
  );
}
