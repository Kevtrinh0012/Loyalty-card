"use client";
import { useEffect, useRef, useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Check, Refresh, Scan, Sparkle } from "./icons";
import { IPhone, LockAlert, ShopMark, WalletDeck, WalletHeader, WalletPass } from "./phone";
import { changeMessage, useStore } from "./store";

/**
 * The customer's side: no app of ours, just the native Apple Wallet app with
 * the Matcha & Crumb pass open. Controls beside the phone stand in for the
 * cashier scanning the pass and confirming the reward.
 */
export default function Customer() {
  const { state, scan, redeem, setView, reset } = useStore();
  const [scanning, setScanning] = useState(false);
  const [details, setDetails] = useState(false);
  const [updated, setUpdated] = useState<string | null>(null);
  const [autoUpdates, setAutoUpdates] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const d = state.design;
  const total = d.stamps;
  const full = state.stamps >= total;
  // the lock-screen banner shows for a few seconds after each pass update
  const [seenAlert, setSeenAlert] = useState(state.alertCount);
  const alertOn = notifications && state.alertCount > seenAlert;

  useEffect(() => {
    if (state.alertCount === seenAlert) return;
    const id = setTimeout(() => setSeenAlert(state.alertCount), 4800);
    return () => clearTimeout(id);
  }, [state.alertCount, seenAlert]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const doScan = () => {
    if (full || scanning) return;
    setDetails(false);
    setScanning(true);
    timer.current = setTimeout(() => {
      setScanning(false);
      scan();
      setUpdated(state.stamps + 1 >= total ? "Reward unlocked" : "Stamp added");
    }, 950);
  };

  const doRedeem = () => {
    if (!full) return;
    setDetails(false);
    redeem();
    setUpdated("Reward redeemed · card reset");
  };

  return (
    <div className="tw-sim">
      <section className="tw-sim-copy">
        <span className="tw-eyebrow">
          <span className="tw-dot-live" /> Customer view · Apple Wallet
        </span>
        <h1>
          Be the guest at <em>{d.business || "your cafe"}.</em>
        </h1>
        <p>
          You&rsquo;re Maya, a regular with {state.stamps} of {total} stamps. There&rsquo;s no {BRAND_NAME} app: your punch card lives in Apple Wallet. At
          checkout, the barista scans the QR code on it and the stamp appears on the pass, with a lock-screen alert from Apple Wallet.
        </p>

        <div className="tw-sim-panel">
          <button className="tw-sim-action" onClick={doScan} disabled={full || scanning}>
            <span className="tw-sim-action-icon">
              <Scan size={20} />
            </span>
            <span>
              <strong>Simulate Checkout QR Scan (+1 Stamp)</strong>
              <small>{full ? "Card is full. Redeem the reward first." : scanning ? "Scanning…" : "Staff scan the pass · updates the dashboard"}</small>
            </span>
          </button>
          <button className="tw-sim-action" onClick={doRedeem} disabled={!full}>
            <span className="tw-sim-action-icon is-gold">
              <Sparkle size={20} />
            </span>
            <span>
              <strong>Redeem Reward</strong>
              <small>{full ? `Staff confirm the ${d.reward}, card goes back to 0/${total}` : `Unlocks at ${total}/${total} stamps`}</small>
            </span>
          </button>
          <div className="tw-sim-links">
            <button onClick={() => setView("dashboard")}>See it in the merchant dashboard →</button>
            <button
              onClick={() => {
                reset();
                setUpdated(null);
                setDetails(false);
              }}
            >
              <Refresh size={14} /> Reset demo
            </button>
          </div>
        </div>
      </section>

      <section className="tw-sim-phone-wrap">
        <div className="tw-sim-glow" aria-hidden />
        <IPhone pro className="tw-sim-phone" dark>
          <div className="tw-wallet">
            {alertOn ? (
              <LockAlert key={state.alertCount} className="tw-lockalert-banner" shop={d.business} message={changeMessage(state.stamps, total, d.reward, d.changeTemplate)} />
            ) : null}
            {details ? (
              <div className="tw-wallet-bar">
                <button onClick={() => setDetails(false)}>‹ Wallet</button>
                <span className="tw-wallet-bar-title">Pass Details</span>
                <span style={{ width: 60 }} />
              </div>
            ) : (
              <WalletHeader />
            )}

            {details ? (
              <div className="tw-pass-back">
                <div className="tw-pb-head">
                  <ShopMark size={44} />
                  <strong>{d.business}</strong>
                  <span>Updated {updated ? "just now" : "today, 8:21 AM"}</span>
                </div>
                <div className="tw-pb-group">
                  <div className="tw-pb-row">
                    <span>Automatic Updates</span>
                    <button className={`tw-switch ${autoUpdates ? "is-on" : ""}`} onClick={() => setAutoUpdates(!autoUpdates)} aria-pressed={autoUpdates}>
                      <span />
                    </button>
                  </div>
                  <div className="tw-pb-row">
                    <span>Allow Notifications</span>
                    <button className={`tw-switch ${notifications ? "is-on" : ""}`} onClick={() => setNotifications(!notifications)} aria-pressed={notifications}>
                      <span />
                    </button>
                  </div>
                </div>
                <div className="tw-pb-group tw-pb-fields">
                  <div>
                    <span>REWARDS EARNED</span>
                    <strong>{state.rewardsEarned}</strong>
                  </div>
                  <div>
                    <span>HOW IT WORKS</span>
                    <p>Show this pass at checkout. Staff scan the QR code to add a stamp. Collect {total} for a {d.reward}.</p>
                  </div>
                  {d.rewardNote ? (
                    <div>
                      <span>REWARD TERMS</span>
                      <p>{d.rewardNote}</p>
                    </div>
                  ) : null}
                  <div>
                    <span>LOCATIONS</span>
                    <p>Capitol Hill Cafe · South Lake Union Bar</p>
                  </div>
                  <div>
                    <span>TERMS</span>
                    <p>One stamp per visit. Rewards can&rsquo;t be exchanged for cash.</p>
                  </div>
                  <div>
                    <span>CARD BY</span>
                    <p>{BRAND_NAME}</p>
                  </div>
                </div>
                <div className="tw-pb-group">
                  <button className="tw-pb-remove" onClick={() => setDetails(false)}>
                    Remove Pass
                  </button>
                </div>
              </div>
            ) : (
              <div className="tw-wallet-front">
                <WalletPass
                  stamps={state.stamps}
                  scanCount={state.scanCount}
                  scanning={scanning}
                  shopName={d.business}
                  rewardName={d.reward}
                  total={total}
                  finish={d.finish}
                  color={d.color}
                />
                <div className={`tw-wallet-status ${updated ? "is-ok" : ""}`} key={`${updated}-${state.scanCount}-${state.rewardsEarned}`}>
                  {scanning ? (
                    <>Scanning…</>
                  ) : updated ? (
                    <>
                      <Check size={13} /> {updated} · just now
                    </>
                  ) : (
                    <>Show this code at checkout</>
                  )}
                </div>
                <button className="tw-pass-details-link" onClick={() => setDetails(true)}>
                  Pass Details
                </button>
              </div>
            )}
            {details ? null : <WalletDeck />}
          </div>
        </IPhone>
      </section>
    </div>
  );
}
