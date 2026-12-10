"use client";
/** Shared phone pieces: the iPhone frame and the Apple Wallet pass. */
import { useMemo, type ReactNode } from "react";
import QRCode from "qrcode";
import { Check, Cup, Matcha, Sparkle } from "./icons";
import { REWARD_NAME, SHOP_NAME, STAMPS_NEEDED, useStore, type Design } from "./store";

export function IPhone({
  children,
  className = "",
  dark = false,
  pro = false,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  /** thin titanium flagship frame */
  pro?: boolean;
}) {
  return (
    <div className={`tw-iphone ${pro ? "is-pro" : ""} ${className}`}>
      <div className="tw-iphone-btn tw-iphone-btn-a" />
      <div className="tw-iphone-btn tw-iphone-btn-b" />
      <div className="tw-iphone-btn tw-iphone-btn-c" />
      <div className="tw-iphone-btn tw-iphone-btn-power" />
      <div className={`tw-iphone-screen ${dark ? "is-dark" : ""}`}>
        <StatusBar light={dark} />
        <div className="tw-iphone-island" />
        {children}
      </div>
    </div>
  );
}

function StatusBar({ light }: { light: boolean }) {
  return (
    <div className={`tw-statusbar ${light ? "is-light" : ""}`}>
      <span>9:41</span>
      <span className="tw-statusbar-icons" aria-hidden>
        <svg width="17" height="11" viewBox="0 0 17 11">
          <rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" fill="currentColor" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="currentColor" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" fill="currentColor" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11">
          <path d="M7.5 2.2c2.2 0 4.2.9 5.7 2.3l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.4l1.1 1.1a8 8 0 0 1 5.7-2.3Z" fill="currentColor" />
          <path d="M7.5 5.4c1.3 0 2.5.5 3.4 1.4L12 5.7a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.9 2.1-1.4 3.4-1.4Z" fill="currentColor" />
          <circle cx="7.5" cy="9.3" r="1.5" fill="currentColor" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" opacity="0.4" fill="none" />
          <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
          <rect x="22.5" y="4" width="1.8" height="4" rx="0.9" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

/** Filled star, used for the "star" stamp style and logo preset. */
export function StarIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="m12 3.2 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8Z" fill="currentColor" />
    </svg>
  );
}

/**
 * The shop's logo on the pass: a preset icon, the business initial, or an
 * uploaded image. Without props it shows the saved pass design's logo.
 */
export function ShopMark({ size = 30, logo, business }: { size?: number; logo?: string; business?: string }) {
  const { state } = useStore();
  const l = logo ?? state.design.logo;
  const name = business ?? state.design.business;
  const inner = size * 0.62;
  if (l.startsWith("data:")) {
    return (
      <span className="tw-shopmark is-image" style={{ width: size, height: size, backgroundImage: `url(${l})` }} aria-hidden />
    );
  }
  return (
    <span className="tw-shopmark" style={{ width: size, height: size }} aria-hidden>
      {l === "matcha" ? (
        <Matcha size={inner} />
      ) : l === "cup" ? (
        <Cup size={inner} />
      ) : l === "star" ? (
        <StarIcon size={inner * 0.9} />
      ) : l === "monogram" ? (
        <span className="tw-monogram" style={{ fontSize: size * 0.48 }}>
          {(name.trim()[0] || "T").toUpperCase()}
        </span>
      ) : (
        <svg viewBox="0 0 32 32" width={inner} height={inner}>
          <path d="M6 24C6 13 13 6 26 6c0 13-7 20-20 18Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M6 24 17 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </span>
  );
}

/** A real, scannable QR code drawn as SVG squares. */
export function QrCode({ value, size = 120, className = "" }: { value: string; size?: number; className?: string }) {
  const { n, cells } = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
    const n = qr.modules.size;
    const cells: [number, number][] = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.data[y * n + x]) cells.push([x, y]);
    return { n, cells };
  }, [value]);
  return (
    <svg className={className} width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} shapeRendering="crispEdges" role="img" aria-label={`QR code ${value}`}>
      <rect x={-1} y={-1} width={n + 2} height={n + 2} fill="#fff" />
      <path d={cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join("")} fill="#0f172a" />
    </svg>
  );
}

/**
 * The Matcha & Crumb store card, laid out like a real Apple Wallet pass:
 * header field, strip with the 8 stamps, secondary fields, and the barcode
 * (a QR code holding the pass serial number) that staff scan at checkout.
 * `scanCount` changes on each stamp so the newest stamp animates in.
 */
export type PassFinish = "navy" | "forest" | "espresso" | "slate" | "custom";

/** Darken (amt < 0) or lighten (amt > 0) a #rrggbb color. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
  return `rgb(${f(n >> 16)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}

export function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 150;
}

/** Columns for the stamp grid: 1 row up to 5, 2 rows up to 12, then rows of up to 7. */
function stampColumns(total: number) {
  if (total <= 5) return total;
  if (total <= 12) return Math.ceil(total / 2);
  return Math.ceil(total / Math.ceil(total / 7));
}

export function WalletPass({
  stamps,
  scanCount = 0,
  memberName = "Maya Chen",
  passId = "MC-7F21-0842",
  scanning = false,
  compact = false,
  shopName = SHOP_NAME,
  rewardName = REWARD_NAME,
  total = STAMPS_NEEDED,
  finish = "navy",
  color = "#7a2e3a",
  design,
}: {
  stamps: number;
  scanCount?: number;
  memberName?: string;
  passId?: string;
  scanning?: boolean;
  compact?: boolean;
  shopName?: string;
  rewardName?: string;
  total?: number;
  finish?: PassFinish;
  /** hex color for the "custom" finish */
  color?: string;
  /** a draft design to preview; defaults to the saved design for logo, labels and stamp style */
  design?: Design;
}) {
  const saved = useStore().state.design;
  const look = design ?? saved;
  const full = stamps >= total;
  const custom = finish === "custom" && /^#[0-9a-f]{6}$/i.test(color);
  const cols = stampColumns(total);
  const iconSize = cols >= 6 ? 13 : cols === 5 ? 16 : 19;
  const finishClass = custom ? "custom" : finish === "custom" ? "navy" : finish;
  return (
    <div
      className={`tw-pass tw-finish-${finishClass} ${custom && isLight(color) ? "is-light" : ""} ${full ? "is-full" : ""} ${compact ? "is-compact" : ""} ${cols >= 6 ? "is-dense" : ""}`}
      style={custom ? { background: `linear-gradient(160deg, ${shade(color, 0.12)} 0%, ${color} 55%, ${shade(color, -0.35)} 100%)` } : undefined}
    >
      <div className="tw-pass-sheen" aria-hidden />
      <div className="tw-pass-top">
        <div className="tw-pass-brand">
          <ShopMark logo={look.logo} business={shopName} />
          <span className="tw-pass-name">
            <span className="tw-pass-shop">{shopName || "Your Cafe"}</span>
            {look.subtitle ? <span className="tw-pass-sub">{look.subtitle}</span> : null}
          </span>
        </div>
        <div className="tw-pass-field tw-right">
          <span className="tw-pass-label">STAMPS</span>
          <span className="tw-pass-value tw-gold-text" key={`v-${scanCount}`}>
            {Math.min(stamps, total)}/{total}
          </span>
        </div>
      </div>

      <div className="tw-pass-strip">
        {full ? (
          <div className="tw-pass-reward" key={`full-${scanCount}`}>
            <Sparkle size={22} />
            <div>
              <div className="tw-pass-reward-kicker">Reward unlocked</div>
              <div className="tw-pass-reward-title">{rewardName}</div>
            </div>
          </div>
        ) : null}
        <div className={`tw-stamp-grid ${full ? "is-dim" : ""}`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 62px))` }}>
          {Array.from({ length: total }, (_, i) => {
            const filled = i < stamps;
            const isNew = filled && i === stamps - 1 && scanCount > 0;
            const Icon = i % 2 === 0 ? Matcha : Cup;
            const mark =
              look.stampStyle === "check" ? (
                <Check size={iconSize} />
              ) : look.stampStyle === "star" ? (
                <StarIcon size={iconSize} />
              ) : look.stampStyle === "circle" ? (
                <span className="tw-stamp-dot" />
              ) : (
                <Icon size={iconSize} />
              );
            return (
              <span
                key={isNew ? `new-${scanCount}` : i}
                className={`tw-stamp tw-stamp-${look.stampStyle} ${filled ? "is-filled" : ""} ${isNew ? "is-new" : ""} ${i === total - 1 ? "is-last" : ""}`}
              >
                {filled ? mark : i === total - 1 ? <Sparkle size={cols >= 6 ? 11 : 15} /> : <span className="tw-stamp-num">{i + 1}</span>}
              </span>
            );
          })}
        </div>
      </div>

      <div className="tw-pass-fields">
        <div className="tw-pass-field">
          <span className="tw-pass-label">{(look.memberLabel || "Member").toUpperCase()}</span>
          <span className="tw-pass-value">{memberName}</span>
        </div>
        <div className="tw-pass-field tw-right">
          <span className="tw-pass-label">REWARD</span>
          <span className="tw-pass-value tw-pass-reward-value">{full ? "Ready now" : rewardName || "Free drink"}</span>
        </div>
      </div>

      {compact ? null : (
        <div className="tw-pass-barcode">
          <div className={`tw-pass-qr ${scanning ? "is-scanning" : ""}`}>
            <QrCode value={passId} size={112} />
            {scanning ? <span className="tw-scan-line" aria-hidden /> : null}
          </div>
          <span className="tw-pass-id">{passId}</span>
        </div>
      )}
    </div>
  );
}

/** The top of the real Wallet app: large "Wallet" title and a round plus button. */
export function WalletHeader() {
  return (
    <div className="tw-wallet-head">
      <span>Wallet</span>
      <span className="tw-wallet-add" aria-hidden>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </span>
    </div>
  );
}

/** Edges of other cards tucked at the bottom of the Wallet screen. */
export function WalletDeck() {
  return (
    <div className="tw-deck" aria-hidden>
      <span className="tw-deck-a" />
      <span className="tw-deck-b" />
      <span className="tw-deck-c tw-amex">
        <span className="tw-amex-filigree tl" />
        <span className="tw-amex-filigree tr" />
        <span className="tw-amex-name">American Express</span>
        <span className="tw-amex-mark">09</span>
        <span className="tw-card-chip" />
        <span className="tw-amex-crest">
          <svg viewBox="0 0 40 40" width="40" height="40">
            <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
            <path
              d="M13 27c0-6 3-11 8-12.5 2.5-.8 5 .2 6 2.4-1.8-.4-3.2.3-3.8 1.7 1.6.6 2.6 2.2 2.6 4.2V27M21 14.5c-1-2.4-.6-4.8 1-6.5 1.2 1.8 1.6 4 .9 6.2M16 22h7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="tw-amex-member">Member</span>
      </span>
    </div>
  );
}

/**
 * An iOS notification as Apple Wallet shows it when a pass field changes: the
 * text is the field's changeMessage, sent by our server with the pass update.
 */
export function LockAlert({ shop, message, className = "", time = "now", logo }: { shop: string; message: string; className?: string; time?: string; logo?: string }) {
  return (
    <div className={`tw-lockalert ${className}`} role="status">
      <span className="tw-lockalert-icon" aria-hidden>
        <ShopMark size={34} logo={logo} business={shop} />
      </span>
      <div className="tw-lockalert-body">
        <div className="tw-lockalert-head">
          <strong>{shop || "Your cafe"}</strong>
          <span>Wallet · {time}</span>
        </div>
        <p>{message}</p>
      </div>
    </div>
  );
}
