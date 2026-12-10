"use client";
import { useState } from "react";
import { BRAND_NAME } from "@/lib/config";
import { Bell, Check, Clock, Lock, Nfc, Pin, Radar, Refresh, Sparkle, User, Wallet } from "./icons";
import { IPhone, LockScreen, WalletPass } from "./phone";
import { REWARD_NAME, STAMPS_NEEDED, useStore, type PhoneScreen } from "./store";

const DOCK: { key: PhoneScreen; label: string; icon: typeof Wallet }[] = [
  { key: "wallet", label: "Pass", icon: Wallet },
  { key: "lock", label: "Lock screen", icon: Lock },
  { key: "activity", label: "Activity", icon: Clock },
  { key: "profile", label: "Profile", icon: User },
];

export default function Customer() {
  const { state, tap, redeem, walkPast, openFromBanner, dismissBanner, setPhoneScreen, setView, reset } = useStore();
  const [ripple, setRipple] = useState(0);
  const [notifs, setNotifs] = useState(true);
  const [nearby, setNearby] = useState(true);
  const full = state.stamps >= STAMPS_NEEDED;
  const screen = state.phoneScreen;

  const doTap = () => {
    if (screen !== "wallet") setPhoneScreen("wallet");
    setRipple((r) => r + 1);
    tap();
  };

  return (
    <div className="tw-sim">
      <section className="tw-sim-copy">
        <span className="tw-eyebrow">
          <span className="tw-dot-live" /> Customer simulator
        </span>
        <h1>
          Be the guest at <em>Matcha &amp; Crumb.</em>
        </h1>
        <p>
          You&rsquo;re Maya, a regular with 7 of 8 stamps. Tap at the counter to earn the last one, or walk past the cafe and
          watch Apple Wallet bring you back.
        </p>

        <div className="tw-sim-panel">
          <button className="tw-sim-action" onClick={doTap} disabled={full}>
            <span className="tw-sim-action-icon">
              <Nfc size={20} />
            </span>
            <span>
              <strong>Simulate Counter NFC Tap</strong>
              <small>{full ? "Card full. Redeem the reward first." : "+1 stamp, updates the dashboard"}</small>
            </span>
          </button>
          <button className="tw-sim-action" onClick={walkPast}>
            <span className="tw-sim-action-icon">
              <Radar size={20} />
            </span>
            <span>
              <strong>Simulate Walking Past Cafe</strong>
              <small>Lock-screen reminder from Apple Wallet</small>
            </span>
          </button>
          <button className="tw-sim-action" onClick={redeem} disabled={!full}>
            <span className="tw-sim-action-icon is-gold">
              <Sparkle size={20} />
            </span>
            <span>
              <strong>Redeem {REWARD_NAME}</strong>
              <small>{full ? "Staff confirms at the counter" : `Unlocks at ${STAMPS_NEEDED}/${STAMPS_NEEDED} stamps`}</small>
            </span>
          </button>
          <div className="tw-sim-links">
            <button onClick={() => setView("dashboard")}>See it in the merchant dashboard →</button>
            <button onClick={reset}>
              <Refresh size={14} /> Reset demo
            </button>
          </div>
        </div>
      </section>

      <section className="tw-sim-phone-wrap">
        <div className="tw-sim-glow" aria-hidden />
        <IPhone className="tw-sim-phone" dark={screen === "lock"}>
          {screen === "lock" ? (
            <LockScreen
              banner={state.banner}
              stamps={state.stamps}
              onOpen={openFromBanner}
              onDismiss={dismissBanner}
              footer={
                <button className="tw-lock-sim" onClick={walkPast}>
                  <Pin size={15} /> Simulate Walking Past Cafe
                </button>
              }
            />
          ) : (
            <div className="tw-app">
              <div className="tw-app-head">
                <div>
                  <span className="tw-app-kicker">Good morning</span>
                  <h2>Maya</h2>
                </div>
                <span className="tw-avatar tw-avatar-gold">MC</span>
              </div>

              <div className="tw-seg" role="tablist">
                <button className={screen === "wallet" ? "is-on" : ""} onClick={() => setPhoneScreen("wallet")}>
                  Wallet pass
                </button>
                <button onClick={() => setPhoneScreen("lock")}>Lock screen</button>
              </div>

              {screen === "wallet" ? (
                <>
                  <WalletPass stamps={state.stamps} tapCount={state.tapCount} highlight={state.passHighlight} />

                  <div className="tw-bubble28 tw-tap-box">
                    <button className={`tw-tap-btn ${full ? "is-done" : ""}`} onClick={full ? redeem : doTap}>
                      <span className="tw-tap-btn-ripples" key={ripple} aria-hidden>
                        {ripple > 0 ? (
                          <>
                            <span />
                            <span />
                            <span />
                          </>
                        ) : null}
                      </span>
                      <span className="tw-tap-btn-icon">{full ? <Sparkle size={18} /> : <Nfc size={18} />}</span>
                      {full ? `Redeem ${REWARD_NAME}` : "Simulate Counter NFC Tap (+1 Stamp)"}
                    </button>
                    <div className={`tw-tap-status ${state.tapCount > 0 ? "is-ok" : ""}`}>
                      {full ? (
                        <>
                          <Check size={14} /> Reward unlocked. Show this pass at the counter.
                        </>
                      ) : state.tapCount > 0 ? (
                        <>
                          <Check size={14} /> Verified tap · {STAMPS_NEEDED - state.stamps} to go
                        </>
                      ) : (
                        <>
                          <Nfc size={14} /> Hold near the {BRAND_NAME} stand
                        </>
                      )}
                    </div>
                  </div>

                  <div className="tw-bubble-row">
                    <div className="tw-bubble28 tw-mini">
                      <span>Rewards earned</span>
                      <strong>{state.rewardsEarned}</strong>
                    </div>
                    <div className="tw-bubble28 tw-mini">
                      <span>Favorite</span>
                      <strong className="tw-mini-text">Ceremonial Matcha</strong>
                    </div>
                  </div>
                </>
              ) : null}

              {screen === "activity" ? (
                <div className="tw-bubble28 tw-activity">
                  <h3>Recent activity</h3>
                  {state.activity.map((a) => (
                    <div key={a.id} className="tw-activity-row">
                      <span className={`tw-activity-icon is-${a.kind}`}>
                        {a.kind === "tap" ? <Nfc size={14} /> : a.kind === "reward" ? <Sparkle size={14} /> : <Bell size={14} />}
                      </span>
                      <div>
                        <strong>{a.title}</strong>
                        <span>{a.detail}</span>
                      </div>
                      <time>{a.when.replace("Today, ", "")}</time>
                    </div>
                  ))}
                </div>
              ) : null}

              {screen === "profile" ? (
                <div className="tw-profile">
                  <div className="tw-bubble28">
                    <div className="tw-profile-row">
                      <span>Member since</span>
                      <strong>Sep 2026</strong>
                    </div>
                    <div className="tw-profile-row">
                      <span>Home cafe</span>
                      <strong>Capitol Hill</strong>
                    </div>
                  </div>
                  <div className="tw-bubble28">
                    <div className="tw-profile-row">
                      <span>Pass updates</span>
                      <button className={`tw-switch ${notifs ? "is-on" : ""}`} onClick={() => setNotifs(!notifs)} aria-pressed={notifs}>
                        <span />
                      </button>
                    </div>
                    <div className="tw-profile-row">
                      <span>Show on lock screen nearby</span>
                      <button className={`tw-switch ${nearby ? "is-on" : ""}`} onClick={() => setNearby(!nearby)} aria-pressed={nearby}>
                        <span />
                      </button>
                    </div>
                  </div>
                  <p className="tw-profile-note">Pass by {BRAND_NAME} for Matcha &amp; Crumb</p>
                </div>
              ) : null}
            </div>
          )}

          <nav className="tw-dock">
            {DOCK.map(({ key, label, icon: Icon }) => (
              <button key={key} className={screen === key ? "is-on" : ""} onClick={() => setPhoneScreen(key)} aria-label={label} title={label}>
                <Icon size={19} />
              </button>
            ))}
          </nav>
        </IPhone>
      </section>
    </div>
  );
}
