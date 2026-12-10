"use client";
/**
 * Merchant tools: the countertop Join QR panel and the browser-based staff
 * scanner. The scanner shows the real flow: staff open a web page (no app),
 * the camera reads the signed token in the guest's Wallet pass QR, the server
 * checks the signature, adds a stamp and pushes the pass update, and Apple
 * Wallet shows the changeMessage on the guest's lock screen.
 */
import { useEffect, useRef, useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Check, Close, Download, Lock, Phone, Qr, Refresh, Scan, Shield, Sparkle } from "./icons";
import { LockAlert, QrCode } from "./phone";
import { changeMessage, useStore } from "./store";

export function slug(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "your-cafe"
  );
}

/** What the guest's pass QR holds: a signed token, not a bare pass number. */
const GUEST_TOKEN = "TW1.MC-7F21-0842.k8QzR2vX9pLmT4sNw7Yd";

export function QrPanel({ compact = false, onHide, onBack }: { compact?: boolean; onHide?: () => void; onBack?: () => void }) {
  const { state, setScanner } = useStore();
  const [toast, setToast] = useState<string | null>(null);
  const joinUrl = `https://${slug(BRAND_NAME)}.app/j/${slug(state.design.business)}`;

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <section className={`tw-qrpanel ${compact ? "is-compact" : ""}`}>
      {onHide ? (
        <button className="tw-icon-btn tw-qrpanel-x" onClick={onHide} aria-label="Hide setup card">
          <Close size={16} />
        </button>
      ) : null}
      <div className="tw-qrpanel-copy">
        <span className="tw-badge-green">
          <Check size={12} /> {compact ? "Your pass is live" : "QR Codes & Stands"}
        </span>
        <h2>{compact ? "Your countertop Join QR is ready." : "Countertop Join QR"}</h2>
        <p>
          Guests scan this with their iPhone camera to add your {state.design.business || "shop"} card to Apple Wallet. It only adds a card. Stamps are added when your
          staff scan the guest&rsquo;s pass at checkout.
        </p>
        <div className="tw-qrpanel-actions">
          <button className="tw-pill tw-pill-gold tw-pill-lg" onClick={() => setScanner(true)}>
            <Scan size={16} /> Open Staff QR Scanner
          </button>
          <button className="tw-pill tw-pill-light" onClick={() => setToast("Demo: the PNG download isn't wired up in the prototype.")}>
            <Download size={15} /> PNG
          </button>
          <button className="tw-pill tw-pill-light" onClick={() => setToast("Demo: the print-ready PDF isn't wired up in the prototype.")}>
            <Download size={15} /> PDF
          </button>
          {onBack ? (
            <button className="tw-text-link tw-text-link-dark" onClick={onBack}>
              Back to Dashboard
            </button>
          ) : null}
        </div>
        <p className="tw-qrpanel-note">
          <Phone size={14} /> The scanner runs in Safari or Chrome on any phone or tablet. Staff sign in once, no app to install.
        </p>
      </div>
      <div className="tw-qrpanel-code">
        <div className="tw-qrpanel-card">
          <span className="tw-qrpanel-shop">{state.design.business || "Your cafe"}</span>
          <QrCode value={joinUrl} size={compact ? 132 : 168} />
          <span className="tw-qrpanel-cta">Scan to add our card to Apple Wallet</span>
        </div>
        <span className="tw-qrpanel-url">{joinUrl.replace("https://", "")}</span>
      </div>
      {toast ? (
        <div className="tw-toast" role="status">
          {toast}
        </div>
      ) : null}
    </section>
  );
}

type Phase = "ready" | "scanning" | "done" | "redeemed";

export function StaffScanner() {
  const { state, scan, redeem, setScanner } = useStore();
  const total = state.design.stamps;
  const full = state.stamps >= total;
  const [phase, setPhase] = useState<Phase>("ready");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setScanner(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [setScanner]);

  const doScan = () => {
    setPhase("scanning");
    timer.current = setTimeout(() => {
      if (!full) scan();
      setPhase("done");
    }, 1200);
  };

  const doRedeem = () => {
    redeem();
    setPhase("redeemed");
  };

  const message = changeMessage(state.stamps, total, state.design.reward, state.design.changeTemplate);

  return (
    <div className="tw-modal-wrap" onClick={() => setScanner(false)}>
      <div className="tw-scanner" role="dialog" aria-label="Staff QR scanner" onClick={(e) => e.stopPropagation()}>
        <div className="tw-scanner-bar">
          <span className="tw-scanner-url">
            <Lock size={12} /> {slug(BRAND_NAME)}.app/scan
          </span>
          <span className="tw-scanner-cam">
            <span className="tw-dot-live" /> Camera on · browser
          </span>
          <button className="tw-icon-btn tw-icon-btn-dark" onClick={() => setScanner(false)} aria-label="Close scanner">
            <Close size={16} />
          </button>
        </div>

        <div className="tw-scanner-body">
          <div className={`tw-viewfinder ${phase === "scanning" ? "is-scanning" : ""} ${phase === "done" || phase === "redeemed" ? "is-hit" : ""}`}>
            <div className="tw-vf-pass">
              <span className="tw-vf-pass-shop">{state.design.business}</span>
              <div className="tw-vf-qr">
                <QrCode value={GUEST_TOKEN} size={150} />
              </div>
              <span className="tw-vf-pass-id">MC-7F21-0842</span>
            </div>
            <span className="tw-vf-corner tl" />
            <span className="tw-vf-corner tr" />
            <span className="tw-vf-corner bl" />
            <span className="tw-vf-corner br" />
            {phase === "scanning" ? <span className="tw-vf-line" /> : null}
          </div>

          <div className="tw-scanner-side">
            {phase === "ready" ? (
              <>
                <h3>Scan the guest&rsquo;s pass</h3>
                <p>Ask the guest to open {state.design.business} in Apple Wallet, then hold their QR code up to the camera.</p>
                <button className="tw-pill tw-pill-gold tw-pill-lg tw-pill-block" onClick={doScan}>
                  <Scan size={16} /> Scan Maya&rsquo;s pass
                </button>
              </>
            ) : null}

            {phase === "scanning" ? (
              <>
                <h3>Reading QR…</h3>
                <p>Checking the signed token with the {BRAND_NAME} server.</p>
              </>
            ) : null}

            {phase === "done" ? (
              <>
                <ul className="tw-scan-checks">
                  <li>
                    <Shield size={16} /> Signature verified. A copied or edited code is rejected.
                  </li>
                  <li>
                    <Check size={16} /> Maya Chen · pass MC-7F21-0842
                  </li>
                  <li>
                    {full ? <Sparkle size={16} /> : <Check size={16} />}
                    {full ? `Card full: ${state.design.reward} is ready` : `+1 stamp · now ${state.stamps}/${total}`}
                  </li>
                  <li>
                    <Check size={16} /> Pass update pushed to Apple Wallet
                  </li>
                </ul>
                <span className="tw-scan-label">What Maya sees on her lock screen</span>
                <LockAlert shop={state.design.business} message={message} />
                <div className="tw-scan-next">
                  {full ? (
                    <button className="tw-pill tw-pill-gold tw-pill-block" onClick={doRedeem}>
                      <Sparkle size={15} /> Redeem {state.design.reward}
                    </button>
                  ) : null}
                  <button className="tw-pill tw-pill-ghost-dark tw-pill-block" onClick={() => setPhase("ready")}>
                    <Refresh size={15} /> Scan next guest
                  </button>
                </div>
              </>
            ) : null}

            {phase === "redeemed" ? (
              <>
                <h3>Reward redeemed</h3>
                <p>The card is back to 0/{total}. The guest&rsquo;s pass updates by itself.</p>
                <span className="tw-scan-label">What Maya sees on her lock screen</span>
                <LockAlert shop={state.design.business} message={message} />
                <div className="tw-scan-next">
                  <button className="tw-pill tw-pill-ghost-dark tw-pill-block" onClick={() => setPhase("ready")}>
                    <Refresh size={15} /> Scan next guest
                  </button>
                </div>
              </>
            ) : null}

            <p className="tw-scanner-foot">
              <Qr size={14} /> Web page on the counter phone or tablet. No app download, for staff or guests.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
