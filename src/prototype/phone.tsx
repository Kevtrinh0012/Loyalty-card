"use client";
/** Shared phone pieces: the iPhone frame, the Wallet pass, and the lock screen. */
import type { ReactNode } from "react";
import { Cup, Lock, Matcha, Nfc, Sparkle, Wallet } from "./icons";
import { REWARD_NAME, SHOP_NAME, STAMPS_NEEDED } from "./store";

export function IPhone({ children, className = "", dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`tw-iphone ${className}`}>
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

export function ShopMark({ size = 30 }: { size?: number }) {
  return (
    <span className="tw-shopmark" style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="0 0 32 32" width={size * 0.62} height={size * 0.62}>
        <path d="M6 24C6 13 13 6 26 6c0 13-7 20-20 18Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M6 24 17 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/**
 * The Apple Wallet store card for Matcha & Crumb.
 * `tapCount` changes on each stamp so the newest stamp animates in.
 */
export function WalletPass({
  stamps,
  tapCount = 0,
  highlight = 0,
  memberName = "Maya Chen",
  passId = "MC-7F21-0842",
}: {
  stamps: number;
  tapCount?: number;
  highlight?: number;
  memberName?: string;
  passId?: string;
}) {
  const full = stamps >= STAMPS_NEEDED;
  return (
    <div key={`hl-${highlight}`} className={`tw-pass ${full ? "is-full" : ""} ${highlight ? "is-highlight" : ""}`}>
      <div className="tw-pass-sheen" aria-hidden />
      <div className="tw-pass-top">
        <div className="tw-pass-brand">
          <ShopMark />
          <span className="tw-pass-shop">{SHOP_NAME}</span>
        </div>
        <div className="tw-pass-field tw-right">
          <span className="tw-pass-label">STAMPS</span>
          <span className="tw-pass-value tw-gold-text">
            {Math.min(stamps, STAMPS_NEEDED)}/{STAMPS_NEEDED}
          </span>
        </div>
      </div>

      <div className="tw-pass-strip">
        {full ? (
          <div className="tw-pass-reward" key={`full-${tapCount}`}>
            <Sparkle size={22} />
            <div>
              <div className="tw-pass-reward-kicker">Reward unlocked</div>
              <div className="tw-pass-reward-title">{REWARD_NAME}</div>
            </div>
          </div>
        ) : null}
        <div className={`tw-stamp-grid ${full ? "is-dim" : ""}`}>
          {Array.from({ length: STAMPS_NEEDED }, (_, i) => {
            const filled = i < stamps;
            const isNew = filled && i === stamps - 1 && tapCount > 0;
            const Icon = i % 2 === 0 ? Matcha : Cup;
            return (
              <span
                key={isNew ? `new-${tapCount}` : i}
                className={`tw-stamp ${filled ? "is-filled" : ""} ${isNew ? "is-new" : ""} ${i === STAMPS_NEEDED - 1 ? "is-last" : ""}`}
              >
                {filled ? <Icon size={19} /> : i === STAMPS_NEEDED - 1 ? <Sparkle size={15} /> : <span className="tw-stamp-num">{i + 1}</span>}
              </span>
            );
          })}
        </div>
      </div>

      <div className="tw-pass-fields">
        <div className="tw-pass-field">
          <span className="tw-pass-label">MEMBER</span>
          <span className="tw-pass-value">{memberName}</span>
        </div>
        <div className="tw-pass-field tw-right">
          <span className="tw-pass-label">REWARD</span>
          <span className="tw-pass-value">{full ? "Ready now" : REWARD_NAME}</span>
        </div>
      </div>

      <div className="tw-pass-bottom">
        <span className="tw-pass-id">{passId}</span>
        <span className="tw-pass-nfc" title="NFC enabled">
          <Nfc size={22} />
        </span>
      </div>
    </div>
  );
}

export function bannerText(stamps: number): string {
  if (stamps >= STAMPS_NEEDED) return `${SHOP_NAME} is nearby — your ${REWARD_NAME} is ready. Tap to open your pass.`;
  const left = STAMPS_NEEDED - stamps;
  if (left === 1) return `${SHOP_NAME} is nearby — Tap to open your punch card for your final stamp!`;
  return `${SHOP_NAME} is nearby — ${left} stamps to your ${REWARD_NAME}. Tap to open your punch card.`;
}

export function LockScreen({
  banner,
  stamps,
  onOpen,
  onDismiss,
  footer,
}: {
  banner: boolean;
  stamps: number;
  onOpen: () => void;
  onDismiss?: () => void;
  footer?: ReactNode;
}) {
  return (
    <div className="tw-lock">
      <div className="tw-lock-top">
        <Lock size={16} />
        <div className="tw-lock-date">Thursday, December 10</div>
        <div className="tw-lock-time">9:41</div>
      </div>

      <div className="tw-lock-stack">
        {banner ? (
          <button type="button" className="tw-ios-banner" onClick={onOpen}>
            <span className="tw-ios-banner-icon" aria-hidden>
              <Wallet size={18} />
            </span>
            <span className="tw-ios-banner-body">
              <span className="tw-ios-banner-head">
                <strong>{SHOP_NAME}</strong>
                <span>now</span>
              </span>
              <span className="tw-ios-banner-text">{bannerText(stamps)}</span>
            </span>
          </button>
        ) : (
          <div className="tw-lock-empty">No new notifications</div>
        )}
        {banner && onDismiss ? (
          <button type="button" className="tw-lock-clear" onClick={onDismiss}>
            Clear
          </button>
        ) : null}
      </div>

      {footer}

      <div className="tw-lock-bottom" aria-hidden>
        <span className="tw-lock-round">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 2h6l-1 6h3l-6 14 1-9H8Z" />
          </svg>
        </span>
        <span className="tw-lock-round">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="7" width="18" height="13" rx="3" />
            <circle cx="12" cy="13.5" r="3.5" />
            <path d="M8.5 7 10 4h4l1.5 3" />
          </svg>
        </span>
      </div>
    </div>
  );
}
