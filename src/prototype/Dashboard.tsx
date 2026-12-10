"use client";
import { useMemo, useState, type FormEvent } from "react";
import { BRAND_NAME } from "@/lib/config";
import {
  Arrow,
  Clock,
  Close,
  Filter,
  Gear,
  Grid,
  Matcha,
  More,
  Nfc,
  Pin,
  Plus,
  Radar,
  Search,
  Sort,
  Sparkle,
  Store,
  Users,
  Wallet,
} from "./icons";
import { LOCATIONS, STAMPS_NEEDED, useStore, type Column, type Customer, type Location } from "./store";

const NAV = [
  { key: "Dashboard", icon: Grid },
  { key: "Wallet Passes", icon: Wallet },
  { key: "NFC Readers & Tags", icon: Nfc },
  { key: "Geofence Campaigns", icon: Radar },
  { key: "Customers", icon: Users },
  { key: "Settings", icon: Gear },
] as const;

const COLUMNS: { key: Column; title: string }[] = [
  { key: "new", title: "New NFC Taps" },
  { key: "active", title: "Active Stampers" },
  { key: "oneAway", title: "1 Stamp Away" },
  { key: "redeemed", title: "Reward Redeemed" },
];

const STAFF = [
  { initials: "RS", name: "Rina S.", role: "Owner", tone: "#C6A87C" },
  { initials: "JT", name: "Jonah T.", role: "Manager", tone: "#2E6F40" },
  { initials: "AL", name: "Ava L.", role: "Barista", tone: "#78716C" },
];

const SORTS = ["Last tap", "Most stamps", "Name"] as const;
type SortKey = (typeof SORTS)[number];

const DRINKS = ["Ceremonial Matcha Latte", "Oat Cortado", "Iced Hojicha Latte", "Flat White", "Yuzu Matcha Tonic"];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Dashboard() {
  const { state, nudge, issuePass } = useStore();
  const [nav, setNav] = useState<string>("Dashboard");
  const [location, setLocation] = useState<Location | "All locations">("All locations");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("Last tap");
  const [sortOpen, setSortOpen] = useState(false);
  const [rewardOnly, setRewardOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [issueOpen, setIssueOpen] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = state.customers.filter(
      (c) =>
        (location === "All locations" || c.location === location) &&
        (!q || c.name.toLowerCase().includes(q) || c.drink.toLowerCase().includes(q) || c.passId.toLowerCase().includes(q)) &&
        (!rewardOnly || c.stamps >= STAMPS_NEEDED - 1),
    );
    if (sort === "Name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Most stamps") list = [...list].sort((a, b) => b.stamps - a.stamps);
    // keep the hero card first in its column for "Last tap": it is the one being demoed
    if (sort === "Last tap") list = [...list].sort((a, b) => Number(!!b.hero) - Number(!!a.hero));
    return list;
  }, [state.customers, location, query, sort, rewardOnly]);

  const filtering = location !== "All locations" || !!query.trim() || rewardOnly;

  return (
    <div className="tw-dash">
      <aside className="tw-side">
        <div className="tw-side-logo">
          <span className="tw-logo-dot">
            <Nfc size={14} />
          </span>
          {BRAND_NAME}
        </div>

        <div className="tw-side-shop">
          <span className="tw-side-shop-mark">
            <Matcha size={18} />
          </span>
          <div>
            <strong>Matcha &amp; Crumb</strong>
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
            <span className="tw-loc-dot" style={{ background: "#1C1917" }} />
            All locations
          </button>
          {LOCATIONS.map((l, i) => (
            <button key={l} className={location === l ? "is-on" : ""} onClick={() => setLocation(l)}>
              <span className="tw-loc-dot" style={{ background: ["#2E6F40", "#C6A87C", "#78716C"][i] }} />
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
            <span className="tw-avatar" style={{ background: "#C6A87C" }}>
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
        {nav !== "Dashboard" ? (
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
                </div>
                <div className="tw-band-tools">
                  <label className="tw-search">
                    <Search size={16} />
                    <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search guests, drinks, pass IDs" />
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
                  <button className="tw-pill tw-pill-dark" onClick={() => setIssueOpen(true)}>
                    <Plus size={15} /> Issue Pass
                  </button>
                </div>
              </div>

              {state.liveEvent ? (
                <div className="tw-live" key={state.liveEvent + state.nextId}>
                  <span className="tw-dot-live" /> Live · {state.liveEvent}
                </div>
              ) : null}

              <div className="tw-kpis">
                <TapsWidget taps={state.weekTaps} stamps={state.weekStamps} />
                <GaugeWidget value={state.repeatRate} />
                <NumberWidget label="Active Apple Wallet Passes" value={state.activePasses.toLocaleString("en-US")} delta="+46 this week" />
                <NumberWidget
                  label="Attributed Revenue"
                  value={`$${Math.round(state.revenue).toLocaleString("en-US")}`}
                  delta="+12.4% vs last month"
                />
              </div>
            </section>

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
                      {cards.map((c) => (c.hero ? <HeroCard key={c.id} c={c} onNudge={nudge} /> : <CustomerCard key={c.id} c={c} />))}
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

      {issueOpen ? (
        <IssueDialog
          onClose={() => setIssueOpen(false)}
          onIssue={(name, drink, loc) => {
            issuePass(name, drink, loc);
            setIssueOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

function StampDots({ stamps, dark = false }: { stamps: number; dark?: boolean }) {
  return (
    <span className={`tw-dots ${dark ? "is-dark" : ""}`}>
      {Array.from({ length: STAMPS_NEEDED }, (_, i) => (
        <span key={i} className={i < stamps ? "is-on" : ""} />
      ))}
    </span>
  );
}

function CustomerCard({ c }: { c: Customer }) {
  return (
    <article className="tw-ccard">
      <div className="tw-ccard-top">
        <span className="tw-avatar tw-avatar-sm">{initials(c.name)}</span>
        <div className="tw-ccard-name">
          <strong>{c.name}</strong>
          <span>{c.drink}</span>
        </div>
      </div>
      <div className="tw-ccard-meta">
        <span>
          <Clock size={13} /> {c.lastTap}
        </span>
      </div>
      <div className="tw-ccard-foot">
        <StampDots stamps={c.stamps} />
        <span className="tw-ccard-stamps">
          {c.stamps}/{STAMPS_NEEDED}
        </span>
      </div>
      <div className="tw-ccard-id">{c.passId}</div>
    </article>
  );
}

function HeroCard({ c, onNudge }: { c: Customer; onNudge: () => void }) {
  return (
    <article className="tw-ccard tw-ccard-hero">
      <div className="tw-ccard-top">
        <span className="tw-avatar tw-avatar-sm tw-avatar-gold">{initials(c.name)}</span>
        <div className="tw-ccard-name">
          <strong>{c.name}</strong>
          <span>{c.drink}</span>
        </div>
        {c.rewardReady ? <span className="tw-badge-gold">Reward ready</span> : <span className="tw-badge-regular">Regular</span>}
      </div>
      <div className="tw-ccard-meta">
        <span>
          <Pin size={13} /> {c.location}
        </span>
        <span>
          <Clock size={13} /> {c.lastTap}
        </span>
      </div>
      <div className="tw-ccard-foot">
        <StampDots stamps={c.stamps} dark />
        <span className="tw-ccard-stamps">
          {c.stamps}/{STAMPS_NEEDED}
        </span>
      </div>
      <div className="tw-ccard-id">Pass ID · {c.passId}</div>
      <button className="tw-nudge-btn" onClick={onNudge}>
        <Radar size={15} /> Trigger Geofence Nudge
      </button>
    </article>
  );
}

function TapsWidget({ taps, stamps }: { taps: number[]; stamps: number[] }) {
  const max = Math.max(...taps) * 1.1;
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const total = taps.reduce((a, b) => a + b, 0);
  return (
    <div className="tw-kpi">
      <div className="tw-kpi-head">
        <span>Weekly NFC Taps &amp; Stamps</span>
        <span className="tw-kpi-arrow">
          <Arrow size={14} />
        </span>
      </div>
      <div className="tw-kpi-big">
        {total.toLocaleString("en-US")} <small>taps</small>
      </div>
      <div className="tw-bars" role="img" aria-label={`Taps per day: ${days.map((d, i) => `${d} ${taps[i]}`).join(", ")}`}>
        {days.map((d, i) => (
          <div key={d} className="tw-bar-col">
            <div className="tw-bar-pair">
              <span className="tw-bar tw-bar-striped" style={{ height: `${(taps[i] / max) * 100}%` }} title={`${taps[i]} taps`} />
              <span className={`tw-bar tw-bar-solid ${i === 4 ? "is-today" : ""}`} style={{ height: `${(stamps[i] / max) * 100}%` }} title={`${stamps[i]} stamps`} />
            </div>
            <span className="tw-bar-label">{d}</span>
          </div>
        ))}
      </div>
      <div className="tw-legend">
        <span>
          <i className="tw-legend-striped" /> Taps
        </span>
        <span>
          <i className="tw-legend-solid" /> Stamps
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
        <span>Repeat Visit Rate</span>
        <span className="tw-kpi-arrow">
          <Arrow size={14} />
        </span>
      </div>
      <svg viewBox="0 0 200 110" className="tw-gauge" role="img" aria-label={`${value}% repeat customers`}>
        {Array.from({ length: ticks + 1 }, (_, i) => {
          const a = Math.PI - (i / ticks) * Math.PI;
          const r1 = 70;
          const r2 = i % 6 === 0 ? 88 : 84;
          return (
            <line
              key={i}
              x1={cx + r1 * Math.cos(a)}
              y1={cy - r1 * Math.sin(a)}
              x2={cx + r2 * Math.cos(a)}
              y2={cy - r2 * Math.sin(a)}
              stroke={i <= on ? (i === on ? "#B59463" : "#1C1917") : "#D9D2C6"}
              strokeWidth={i === on ? 3.2 : 2.2}
              strokeLinecap="round"
            />
          );
        })}
        <text x={cx} y={cy - 14} textAnchor="middle" className="tw-gauge-num">
          {value}%
        </text>
        <text x={cx} y={cy + 4} textAnchor="middle" className="tw-gauge-label">
          Repeat Customers
        </text>
      </svg>
    </div>
  );
}

function NumberWidget({ label, value, delta }: { label: string; value: string; delta: string }) {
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
      <div className="tw-delta">
        <Arrow size={12} /> {delta}
      </div>
    </div>
  );
}

function IssueDialog({ onClose, onIssue }: { onClose: () => void; onIssue: (name: string, drink: string, loc: Location) => void }) {
  const [name, setName] = useState("");
  const [drink, setDrink] = useState(DRINKS[0]);
  const [loc, setLoc] = useState<Location>(LOCATIONS[0]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) onIssue(name.trim().slice(0, 40), drink, loc);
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
        <p className="tw-modal-sub">Sends an Apple Wallet punch card with a welcome stamp. In this prototype the guest appears under New NFC Taps.</p>
        <label>
          Guest name
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Olivia Park" />
        </label>
        <label>
          Favorite drink
          <select value={drink} onChange={(e) => setDrink(e.target.value)}>
            {DRINKS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label>
          Location
          <select value={loc} onChange={(e) => setLoc(e.target.value as Location)}>
            {LOCATIONS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        <button className="tw-pill tw-pill-dark tw-pill-block" disabled={!name.trim()}>
          <Wallet size={15} /> Issue pass
        </button>
      </form>
    </div>
  );
}
