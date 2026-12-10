"use client";
/**
 * The pass designer, used in onboarding ("Customize your pass") and in the
 * merchant dashboard's Settings: business name, brand color (presets or any
 * custom color), stamps needed (presets or any count from 1 to 25) and reward,
 * with a live Apple Wallet preview.
 */
import { useState, type ReactNode } from "react";
import { Minus, Plus } from "./icons";
import { IPhone, WalletDeck, WalletHeader, WalletPass, type PassFinish } from "./phone";
import { useStore, type Design } from "./store";

const PRESETS: { id: Exclude<PassFinish, "custom">; label: string }[] = [
  { id: "navy", label: "Midnight Navy & Gold" },
  { id: "forest", label: "Deep Forest Green" },
  { id: "espresso", label: "Espresso" },
  { id: "slate", label: "Slate" },
];
const STAMP_PRESETS = [6, 8, 10];
export const MIN_STAMPS = 1;
export const MAX_STAMPS = 25;

const clampStamps = (n: number) => Math.min(MAX_STAMPS, Math.max(MIN_STAMPS, Math.round(n) || MIN_STAMPS));

export function PassFields({ d, set }: { d: Design; set: (patch: Partial<Design>) => void }) {
  const customStamps = !STAMP_PRESETS.includes(d.stamps);
  const hexOk = /^#[0-9a-f]{6}$/i.test(d.color);

  return (
    <div className="tw-fieldset">
      <label>
        Business name
        <input value={d.business} maxLength={32} onChange={(e) => set({ business: e.target.value })} />
      </label>

      <div className="tw-field-block">
        <span className="tw-field-label">Brand color</span>
        <div className="tw-color-opts">
          {PRESETS.map((c) => (
            <button type="button" key={c.id} className={`tw-color-opt ${d.finish === c.id ? "is-on" : ""}`} onClick={() => set({ finish: c.id })} aria-pressed={d.finish === c.id}>
              <span className={`tw-chip tw-chip-${c.id}`} />
              {c.label}
            </button>
          ))}
        </div>
        <div className={`tw-custom-color ${d.finish === "custom" ? "is-on" : ""}`}>
          <label className="tw-wheel" title="Pick any color">
            <input type="color" value={hexOk ? d.color : "#7a2e3a"} onChange={(e) => set({ color: e.target.value, finish: "custom" })} aria-label="Custom brand color" />
            <span className="tw-wheel-ring" aria-hidden />
            <span className="tw-wheel-dot" style={{ background: hexOk ? d.color : "#7a2e3a" }} aria-hidden />
          </label>
          <div className="tw-custom-color-text">
            <strong>Custom color</strong>
            <span>Tap the wheel, or type a hex code</span>
          </div>
          <div className="tw-hex">
            <span className="tw-hex-swatch" style={{ background: hexOk ? d.color : "transparent" }} />
            <input
              value={d.color}
              maxLength={7}
              spellCheck={false}
              onChange={(e) => {
                const v = e.target.value.startsWith("#") ? e.target.value : `#${e.target.value}`;
                set({ color: v, ...(/^#[0-9a-f]{6}$/i.test(v) ? { finish: "custom" as const } : {}) });
              }}
              onFocus={() => hexOk && set({ finish: "custom" })}
              aria-label="Hex color"
            />
          </div>
        </div>
      </div>

      <div className="tw-field-block">
        <span className="tw-field-label">Stamps required</span>
        <div className="tw-stamp-pick">
          <div className="tw-seg">
            {STAMP_PRESETS.map((n) => (
              <button type="button" key={n} className={d.stamps === n ? "is-on" : ""} onClick={() => set({ stamps: n })} aria-pressed={d.stamps === n}>
                {n}
              </button>
            ))}
          </div>
          <div className={`tw-stamp-custom ${customStamps ? "is-on" : ""}`}>
            <span>Custom</span>
            <div className="tw-stepper">
              <button type="button" onClick={() => set({ stamps: clampStamps(d.stamps - 1) })} disabled={d.stamps <= MIN_STAMPS} aria-label="Fewer stamps">
                <Minus size={14} />
              </button>
              <input
                type="number"
                min={MIN_STAMPS}
                max={MAX_STAMPS}
                value={d.stamps}
                onChange={(e) => set({ stamps: clampStamps(Number(e.target.value)) })}
                aria-label="Custom stamp count"
              />
              <button type="button" onClick={() => set({ stamps: clampStamps(d.stamps + 1) })} disabled={d.stamps >= MAX_STAMPS} aria-label="More stamps">
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>
        <span className="tw-field-help">Any number from {MIN_STAMPS} to {MAX_STAMPS}. The stamp grid on the pass updates as you change it.</span>
      </div>

      <label>
        Reward name
        <input value={d.reward} maxLength={40} onChange={(e) => set({ reward: e.target.value })} />
      </label>
    </div>
  );
}

export function PassPreview({ d, label = "Live Apple Wallet preview" }: { d: Design; label?: ReactNode }) {
  return (
    <aside className="tw-customize-preview">
      <span className="tw-summary-label">{label}</span>
      <IPhone pro dark className="tw-customize-phone">
        <div className="tw-wallet">
          <WalletHeader />
          <div className="tw-wallet-front">
            <WalletPass
              stamps={Math.max(0, d.stamps - 2)}
              shopName={d.business}
              rewardName={d.reward}
              total={d.stamps}
              finish={d.finish}
              color={d.color}
              memberName="Guest"
              passId="TW-PREVIEW-0001"
            />
          </div>
          <WalletDeck />
        </div>
      </IPhone>
    </aside>
  );
}

/** Dashboard → Settings: edit the live pass design. */
export function PassSettings({ onBack }: { onBack: () => void }) {
  const { state, setDesign } = useStore();
  const [d, setD] = useState<Design>(state.design);
  const [saved, setSaved] = useState(false);
  const set = (patch: Partial<Design>) => {
    setSaved(false);
    setD((prev) => ({ ...prev, ...patch }));
  };
  const changed = JSON.stringify(d) !== JSON.stringify(state.design);

  return (
    <section className="tw-pass-settings">
      <div className="tw-pass-settings-head">
        <div>
          <span className="tw-band-kicker">Settings · Pass design</span>
          <h1>Your Apple Wallet pass</h1>
          <p>Changes go out as a pass update. Guests&rsquo; cards refresh in Apple Wallet by themselves.</p>
        </div>
        <button className="tw-text-link tw-text-link-dark" onClick={onBack}>
          Back to Dashboard
        </button>
      </div>
      <div className="tw-checkout-grid">
        <div className="tw-checkout-form">
          <PassFields d={d} set={set} />
          <button
            className="tw-pill tw-pill-gold tw-pill-lg tw-pill-block"
            disabled={!changed || !d.business.trim() || !d.reward.trim()}
            onClick={() => {
              setDesign({ ...d, business: d.business.trim(), reward: d.reward.trim() });
              setSaved(true);
            }}
          >
            {saved ? "Saved · pass update sent" : "Save & update guests' passes"}
          </button>
        </div>
        <PassPreview d={d} />
      </div>
    </section>
  );
}
