"use client";
import { useMemo, useState, type FormEvent } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Arrow, Clock, Scan, Close, Filter, Gear, Grid, Info, More, Pin, Plus, Qr, Search, Sort, Sparkle, Store, Users, Wallet } from "./icons";
import { PassStudio } from "./passEditor";
import { ShopMark } from "./phone";
import { QrPanel, StaffScanner } from "./scanner";
import { AVG_TICKET, LOCATIONS, useStore, type Column, type Customer, type Location } from "./store";

const NAV = [
  { key: "Dashboard", icon: Grid },
  { key: "Wallet Passes", icon: Wallet },
  { key: "QR Codes & Stands", icon: Qr },
  { key: "Customers", icon: Users },
  { key: "Rewards", icon: Sparkle },
  { key: "Settings", icon: Gear },
] as const;

const COLUMNS: { key: Column; title: string }[] = [
  { key: "new", title: "New Passes" },
  { key: "active", title: "Collecting Stamps" },
  { key: "oneAway", title: "1 Stamp Away" },
  { key: "redeemed", title: "Reward Redeemed" },
];

const STAFF = [
  { initials: "RS", name: "Rina S.", role: "Owner", tone: "#c8a464" },
  { initials: "JT", name: "Jonah T.", role: "Manager", tone: "#143d30" },
  { initials: "AL", name: "Ava L.", role: "Barista", tone: "#475569" },
];

const SORTS = ["Last scan", "Most stamps", "Name"] as const;
type SortKey = (typeof SORTS)[number];

function initials(name: string | null) {
  if (!name) return "#";
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Dashboard() {
  const { state, setView, issuePass, setScanner } = useStore();
  const total = state.design.stamps;
  const [explainOpen, setExplainOpen] = useState(true);
  const [nav, setNav] = useState<string>("Dashboard");
  const [location, setLocation] = useState<Location | "All locations">("All locations");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("Last scan");
  const [sortOpen, setSortOpen] = useState(false);
  const [rewardOnly, setRewardOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [issueOpen, setIssueOpen] = useState(false);
  const [setupHidden, setSetupHidden] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = state.customers.filter(
      (c) =>
        (location === "All locations" || c.location === location) &&
        (!q || (c.name ?? "anonymous").toLowerCase().includes(q) || c.passId.toLowerCase().includes(q)) &&
        (!rewardOnly || c.stamps >= total - 1),
    );
    if (sort === "Name") list = [...list].sort((a, b) => (a.name ?? "~").localeCompare(b.name ?? "~"));
    if (sort === "Most stamps") list = [...list].sort((a, b) => b.stamps - a.stamps);
    // keep the hero card first in its column for "Last scan": it is the one being demoed
    if (sort === "Last scan") list = [...list].sort((a, b) => Number(!!b.hero) - Number(!!a.hero));
    return list;
  }, [state.customers, location, query, sort, rewardOnly, total]);

  const filtering = location !== "All locations" || !!query.trim() || rewardOnly;

  return (
    <div className="tw-dash">
      <aside className="tw-side">
        <div className="tw-side-logo">
          <span className="tw-logo-dot">
            <Qr size={14} />
          </span>
          {BRAND_NAME}
        </div>

        <div className="tw-side-shop">
          <ShopMark size={36} />
          <div>
            <strong>{state.design.business || "Your cafe"}</strong>
            <span>Studio plan</span>
          </div>
        </div>

        <nav className="tw-side-nav">
          {NAV.map(({ key, icon: Icon }) => (
            <button key={key} className={nav === key ? "is-on" : ""} onClick={() => setNav(key)}>
              <Icon size={18} />
              {key}
            </button>
          ))}
        </nav>

        <div className="tw-side-group">
          <div className="tw-side-label">Locations</div>
          <button className={location === "All locations" ? "is-on" : ""} onClick={() => setLocation("All locations")}>
            <span className="tw-loc-dot" style={{ background: "#0b132b" }} />
            All locations
          </button>
          {LOCATIONS.map((l, i) => (
            <button key={l} className={location === l ? "is-on" : ""} onClick={() => setLocation(l)}>
              <span className="tw-loc-dot" style={{ background: ["#143d30", "#c8a464", "#475569"][i] }} />
              {l}
            </button>
          ))}
        </div>

        <div className="tw-side-staff">
          <div className="tw-side-label">Team</div>
          <div className="tw-avatars">
            {STAFF.map((s) => (
              <span key={s.initials} className="tw-avatar" style={{ background: s.tone }} title={`${s.name} · ${s.role}`}>
                {s.initials}
              </span>
            ))}
            <span className="tw-avatar tw-avatar-add" title="Invite staff">
              <Plus size={14} />
            </span>
          </div>
          <div className="tw-side-me">
            <span className="tw-avatar" style={{ background: "#c8a464" }}>
              RS
            </span>
            <div>
              <strong>Rina Sato</strong>
              <span>Owner</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="tw-dash-main">
        {nav === "QR Codes & Stands" ? (
          <QrPanel onBack={() => setNav("Dashboard")} />
        ) : nav === "Wallet Passes" || nav === "Settings" ? (
          <PassStudio key={nav} from={nav} onBack={() => setNav("Dashboard")} />
        ) : nav !== "Dashboard" ? (
          <section className="tw-empty-state">
            <span className="tw-empty-icon">
              <Sparkle size={22} />
            </span>
            <h2>{nav}</h2>
            <p>This screen is part of the full product. In this prototype, the Dashboard shows the live data.</p>
            <button className="tw-pill tw-pill-dark" onClick={() => setNav("Dashboard")}>
              Back to Dashboard
            </button>
          </section>
        ) : (
          <>
            <section className="tw-band">
              <div className="tw-band-top">
                <div>
                  <div className="tw-band-kicker">
                    <Store size={14} /> {location}
                  </div>
                  <h1>Good morning, Rina</h1>
                  <button className="tw-customize-link" onClick={() => setNav("Wallet Passes")}>
                    <Sparkle size={14} /> Customize Pass
                  </button>
                </div>
                <div className="tw-band-tools">
                  <label className="tw-search">
                    <Search size={16} />
                    <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search guests or pass IDs" />
                  </label>
                  <div className="tw-menu-wrap">
                    <button className="tw-pill tw-pill-light" onClick={() => (setSortOpen(!sortOpen), setFiltersOpen(false))}>
                      <Sort size={15} /> Sort by: {sort}
                    </button>
                    {sortOpen ? (
                      <div className="tw-menu">
                        {SORTS.map((s) => (
                          <button key={s} className={sort === s ? "is-on" : ""} onClick={() => (setSort(s), setSortOpen(false))}>
                            {s}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <div className="tw-menu-wrap">
                    <button className={`tw-pill tw-pill-light ${filtering ? "is-active" : ""}`} onClick={() => (setFiltersOpen(!filtersOpen), setSortOpen(false))}>
                      <Filter size={15} /> Filters
                    </button>
                    {filtersOpen ? (
                      <div className="tw-menu">
                        <label className="tw-check">
                          <input type="checkbox" checked={rewardOnly} onChange={(e) => setRewardOnly(e.target.checked)} />
                          Close to a reward
                        </label>
                        <button
                          onClick={() => {
                            setRewardOnly(false);
                            setQuery("");
                            setLocation("All locations");
                            setFiltersOpen(false);
                          }}
                        >
                          Clear all filters
                        </button>
                      </div>
                    ) : null}
                  </div>
                  <button className={`tw-pill tw-pill-light ${explainOpen ? "is-active" : ""}`} onClick={() => setExplainOpen(!explainOpen)}>
                    <Info size={15} /> How we track this
                  </button>
                  <button className="tw-pill tw-pill-light" onClick={() => setIssueOpen(true)}>
                    <Plus size={15} /> Issue Pass
                  </button>
                  <button className="tw-pill tw-pill-gold" onClick={() => setScanner(true)}>
                    <Scan size={15} /> Open Staff QR Scanner
                  </button>
                </div>
              </div>

              {state.liveEvent ? (
                <div className="tw-live" key={state.liveEvent + state.nextId}>
                  <span className="tw-dot-live" /> Live · {state.liveEvent}
                </div>
              ) : null}

              <div className="tw-kpis">
                <ScansWidget joins={state.weekJoins} stamps={state.weekStamps} />
                <GaugeWidget value={state.repeatRate} />
                <NumberWidget
                  label="Passes in Apple Wallet"
                  value={state.passesInWallet.toLocaleString("en-US")}
                  delta={`+${state.passesAdded7d} added`}
                  note={`${state.passesRemoved7d} removed this week`}
                />
                <NumberWidget
                  label="Est. Repeat Revenue · 30 days"
                  value={`$${Math.round(state.repeatVisits30d * AVG_TICKET).toLocaleString("en-US")}`}
                  delta="Estimate"
                  note={`${state.repeatVisits30d.toLocaleString("en-US")} repeat visits × $${AVG_TICKET.toFixed(2)} avg ticket`}
                  muted
                />
              </div>
            </section>

            {state.onboarded && !setupHidden ? <QrPanel compact onHide={() => setSetupHidden(true)} /> : null}

            {explainOpen ? <TrackingExplainer onClose={() => setExplainOpen(false)} /> : null}

            <section className="tw-board">
              {COLUMNS.map((col) => {
                const cards = visible.filter((c) => c.column === col.key);
                const count = filtering ? cards.length : cards.length + state.hiddenCounts[col.key];
                const more = filtering ? 0 : state.hiddenCounts[col.key];
                return (
                  <div key={col.key} className="tw-col">
                    <div className="tw-col-head">
                      <h3>{col.title}</h3>
                      <span className="tw-count">{count}</span>
                      <button className="tw-icon-btn" aria-label="Column options">
                        <More size={16} />
                      </button>
                    </div>
                    <div className="tw-col-body">
                      {cards.map((c) => (c.hero ? <HeroCard key={c.id} c={c} onView={() => setView("customer")} /> : <CustomerCard key={c.id} c={c} />))}
                      {cards.length === 0 ? <div className="tw-col-empty">No guests match</div> : null}
                      {more > 0 ? <div className="tw-col-more">+{more} more guests</div> : null}
                    </div>
                  </div>
                );
              })}
            </section>
          </>
        )}
      </main>

      {state.scannerOpen ? <StaffScanner /> : null}

      {issueOpen ? (
        <IssueDialog
          onClose={() => setIssueOpen(false)}
          onIssue={(name, loc) => {
            issuePass(name, loc);
            setIssueOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

function StampDots({ stamps, dark = false }: { stamps: number; dark?: boolean }) {
  const total = useStore().state.design.stamps;
  return (
    <span className={`tw-dots ${dark ? "is-dark" : ""}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < stamps ? "is-on" : ""} />
      ))}
    </span>
  );
}

function CustomerCard({ c }: { c: Customer }) {
  const total = useStore().state.design.stamps;
  return (
    <article className="tw-ccard">
      <div className="tw-ccard-top">
        <span className={`tw-avatar tw-avatar-sm ${c.name ? "" : "is-anon"}`}>{initials(c.name)}</span>
        <div className="tw-ccard-name">
          <strong>{c.name ?? "Anonymous pass"}</strong>
          <span>
            {c.visits} visit{c.visits === 1 ? "" : "s"} · {c.lastScan}
          </span>
        </div>
      </div>
      <div className="tw-ccard-foot">
        <StampDots stamps={c.stamps} />
        <span className="tw-ccard-stamps">
          {Math.min(c.stamps, total)}/{total}
        </span>
      </div>
      <div className="tw-ccard-id">{c.passId}</div>
    </article>
  );
}

function HeroCard({ c, onView }: { c: Customer; onView: () => void }) {
  const total = useStore().state.design.stamps;
  return (
    <article className="tw-ccard tw-ccard-hero">
      <div className="tw-ccard-top">
        <span className="tw-avatar tw-avatar-sm tw-avatar-gold">{initials(c.name)}</span>
        <div className="tw-ccard-name">
          <strong>{c.name}</strong>
          <span>{c.visits} visits</span>
        </div>
        {c.rewardReady ? <span className="tw-badge-gold">Reward ready</span> : null}
      </div>
      <div className="tw-ccard-meta">
        <span>
          <Pin size={13} /> {c.location}
        </span>
        <span>
          <Clock size={13} /> {c.lastScan}
        </span>
      </div>
      <div className="tw-ccard-foot">
        <StampDots stamps={c.stamps} dark />
        <span className="tw-ccard-stamps">
          {Math.min(c.stamps, total)}/{total}
        </span>
      </div>
      <div className="tw-ccard-id">Pass ID · {c.passId}</div>
      <button className="tw-nudge-btn" onClick={onView}>
        <Wallet size={15} /> View Wallet pass
      </button>
    </article>
  );
}

function ScansWidget({ joins, stamps }: { joins: number[]; stamps: number[] }) {
  const max = Math.max(...stamps.map((s, i) => s + joins[i])) * 1.05;
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const total = joins.reduce((a, b) => a + b, 0) + stamps.reduce((a, b) => a + b, 0);
  return (
    <div className="tw-kpi">
      <div className="tw-kpi-head">
        <span>QR Code Scans · this week</span>
      </div>
      <div className="tw-kpi-huge">{total.toLocaleString("en-US")}</div>
      <div className="tw-bars" role="img" aria-label={`Scans per day: ${days.map((d, i) => `${d} ${joins[i]} joins, ${stamps[i]} stamps`).join("; ")}`}>
        {days.map((d, i) => (
          <div key={d} className="tw-bar-col">
            <div className="tw-bar-pair">
              <span className="tw-bar tw-bar-striped" style={{ height: `${Math.max(6, (joins[i] / max) * 100 * 4)}%` }} title={`${joins[i]} new passes`} />
              <span className={`tw-bar tw-bar-solid ${i === 4 ? "is-today" : ""}`} style={{ height: `${(stamps[i] / max) * 100}%` }} title={`${stamps[i]} stamps`} />
            </div>
            <span className="tw-bar-label">{d}</span>
          </div>
        ))}
      </div>
      <div className="tw-legend">
        <span>
          <i className="tw-legend-striped" /> Counter QR: joined
        </span>
        <span>
          <i className="tw-legend-solid" /> Checkout: stamped
        </span>
      </div>
    </div>
  );
}

function GaugeWidget({ value }: { value: number }) {
  const ticks = 36;
  const on = Math.round((value / 100) * ticks);
  const cx = 100;
  const cy = 96;
  return (
    <div className="tw-kpi">
      <div className="tw-kpi-head">
        <span>Repeat Customers</span>
      </div>
      <svg viewBox="0 0 200 104" className="tw-gauge" role="img" aria-label={`${value}% of passes came back`}>
        {Array.from({ length: ticks + 1 }, (_, i) => {
          const a = Math.PI - (i / ticks) * Math.PI;
          const r1 = 72;
          const r2 = i % 6 === 0 ? 92 : 87;
          return (
            <line
              key={i}
              x1={cx + r1 * Math.cos(a)}
              y1={cy - r1 * Math.sin(a)}
              x2={cx + r2 * Math.cos(a)}
              y2={cy - r2 * Math.sin(a)}
              stroke={i <= on ? (i === on ? "#c8a464" : "#0b132b") : "#e2e8f0"}
              strokeWidth={i === on ? 3.2 : 2.2}
              strokeLinecap="round"
            />
          );
        })}
        <text x={cx} y={cy - 8} textAnchor="middle" className="tw-gauge-num">
          {value}%
        </text>
      </svg>
      <div className="tw-kpi-note">Passes with 2+ visits in 30 days</div>
    </div>
  );
}

function NumberWidget({ label, value, delta, note, muted = false }: { label: string; value: string; delta: string; note: string; muted?: boolean }) {
  return (
    <div className="tw-kpi tw-kpi-number">
      <div className="tw-kpi-head">
        <span>{label}</span>
        <span className="tw-kpi-arrow">
          <Arrow size={14} />
        </span>
      </div>
      <div className="tw-kpi-huge" key={value}>
        {value}
      </div>
      <div className="tw-kpi-foot">
        <span className={`tw-delta ${muted ? "is-muted" : ""}`}>{delta}</span>
        <span className="tw-kpi-note">{note}</span>
      </div>
    </div>
  );
}

const TRACKING = [
  {
    title: "Stamps & repeat visits",
    yes: [
      "Every pass has its own serial number (its QR code). Each checkout scan adds a stamp to that serial, with time and location.",
      "Repeat visits = scans per pass over time.",
    ],
    no: ["Who the guest is, unless they type a name or email on the join page before adding the pass. Otherwise the pass stays anonymous."],
  },
  {
    title: "Passes in Apple Wallet",
    yes: [
      "When a pass is added, the iPhone registers it with our server. When it is deleted, the iPhone unregisters it. That gives a near-exact live count.",
    ],
    no: [
      "Guests who turn off automatic updates for the pass also unregister, so they look removed.",
      "Whether or when someone opens the pass. Apple shares no view data.",
    ],
  },
  {
    title: "Revenue",
    yes: ["QR only: an estimate, repeat visits × your average ticket (you set it in Settings)."],
    no: ["What each guest actually spent. That needs a POS connection (Square, Clover, Toast) that links the scan to the sale."],
  },
];

function TrackingExplainer({ onClose }: { onClose: () => void }) {
  return (
    <section className="tw-explain">
      <div className="tw-explain-head">
        <div>
          <h2>What these numbers can really track</h2>
          <p>The punch card lives in Apple Wallet, with no app of ours on the guest&rsquo;s phone. Here&rsquo;s what that allows.</p>
        </div>
        <button className="tw-icon-btn" onClick={onClose} aria-label="Hide">
          <Close size={16} />
        </button>
      </div>
      <div className="tw-explain-grid">
        {TRACKING.map((t) => (
          <div key={t.title} className="tw-explain-card">
            <h3>{t.title}</h3>
            <ul>
              {t.yes.map((y) => (
                <li key={y} className="is-yes">
                  <span>✓</span>
                  {y}
                </li>
              ))}
              {t.no.map((n) => (
                <li key={n} className="is-no">
                  <span>–</span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function IssueDialog({ onClose, onIssue }: { onClose: () => void; onIssue: (name: string | null, loc: Location) => void }) {
  const [name, setName] = useState("");
  const [loc, setLoc] = useState<Location>(LOCATIONS[0]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onIssue(name.trim().slice(0, 40) || null, loc);
  };
  return (
    <div className="tw-modal-bg" onClick={onClose}>
      <form className="tw-modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <div className="tw-modal-head">
          <h3>Issue a Wallet pass</h3>
          <button type="button" className="tw-icon-btn" onClick={onClose} aria-label="Close">
            <Close size={16} />
          </button>
        </div>
        <p className="tw-modal-sub">
          Guests usually add a pass themselves by scanning the counter QR code. This simulates one. Leave the name empty for an anonymous pass.
        </p>
        <label>
          Guest name (optional)
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Olivia Park" />
        </label>
        <label>
          Location
          <select value={loc} onChange={(e) => setLoc(e.target.value as Location)}>
            {LOCATIONS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        <button className="tw-pill tw-pill-dark tw-pill-block">
          <Wallet size={15} /> Issue pass
        </button>
      </form>
    </div>
  );
}
