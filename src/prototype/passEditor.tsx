"use client";
/**
 * The pass designer.
 * - PassFields: the short form used in onboarding ("Customize your pass").
 * - PassStudio: the full editor in the merchant dashboard (Wallet Passes, and
 *   Settings), with identity, colors and logo, stamps and stamp style, and the
 *   lock-screen message, plus Save Pass Changes and Reset to Default.
 * Both show a live Apple Wallet preview and write to the one shared design.
 */
import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { Check, Close, Cup, Matcha, Minus, Plus, Refresh } from "./icons";
import { IPhone, LockAlert, ShopMark, StarIcon, WalletDeck, WalletHeader, WalletPass, type PassFinish } from "./phone";
import { DEFAULT_CHANGE_TEMPLATE, DEFAULT_DESIGN, LOGO_PRESETS, changeMessage, useStore, type Design, type StampStyle } from "./store";

const PRESETS: { id: Exclude<PassFinish, "custom">; label: string }[] = [
  { id: "navy", label: "Midnight Navy & Gold" },
  { id: "forest", label: "Deep Forest Green" },
  { id: "espresso", label: "Espresso" },
  { id: "slate", label: "Slate" },
];
const STAMP_PRESETS = [6, 8, 10];
export const MIN_STAMPS = 1;
export const MAX_STAMPS = 25;

const LOGO_LABELS: Record<(typeof LOGO_PRESETS)[number], string> = {
  leaf: "Leaf",
  matcha: "Matcha bowl",
  cup: "Coffee cup",
  star: "Star",
  monogram: "Initial",
};

const STAMP_STYLES: { id: StampStyle; label: string }[] = [
  { id: "icon", label: "Cup & bowl" },
  { id: "circle", label: "Filled circle" },
  { id: "check", label: "Checkmark" },
  { id: "star", label: "Star" },
];

const clampStamps = (n: number) => Math.min(MAX_STAMPS, Math.max(MIN_STAMPS, Math.round(n) || MIN_STAMPS));
type Setter = (patch: Partial<Design>) => void;

function ColorField({ d, set }: { d: Design; set: Setter }) {
  const hexOk = /^#[0-9a-f]{6}$/i.test(d.color);
  return (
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
  );
}

function StampCountField({ d, set }: { d: Design; set: Setter }) {
  const customStamps = !STAMP_PRESETS.includes(d.stamps);
  return (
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
      <span className="tw-field-help">
        Any number from {MIN_STAMPS} to {MAX_STAMPS}. The stamp grid on the pass updates as you change it.
      </span>
    </div>
  );
}

/** The short onboarding form. */
export function PassFields({ d, set }: { d: Design; set: Setter }) {
  return (
    <div className="tw-fieldset">
      <label>
        Business name
        <input value={d.business} maxLength={32} onChange={(e) => set({ business: e.target.value })} />
      </label>
      <ColorField d={d} set={set} />
      <StampCountField d={d} set={set} />
      <label>
        Reward name
        <input value={d.reward} maxLength={40} onChange={(e) => set({ reward: e.target.value })} />
      </label>
    </div>
  );
}

export function PassPreview({ d, label = "Live Apple Wallet preview", footer }: { d: Design; label?: ReactNode; footer?: ReactNode }) {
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
              design={d}
              memberName="Maya Chen"
              passId="TW-PREVIEW-0001"
            />
          </div>
          <WalletDeck />
        </div>
      </IPhone>
      {footer}
    </aside>
  );
}

const sameDesign = (a: Design, b: Design) => JSON.stringify(a) === JSON.stringify(b);

/** The full Pass Studio in the merchant dashboard. */
export function PassStudio({ onBack, from = "Wallet Passes" }: { onBack: () => void; from?: string }) {
  const { state, setDesign } = useStore();
  const [d, setD] = useState<Design>(state.design);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const changed = !sameDesign(d, state.design);
  const set: Setter = (patch) => {
    setSavedAt(null);
    setD((prev) => ({ ...prev, ...patch }));
  };

  useEffect(() => {
    if (!savedAt) return;
    const id = setTimeout(() => setSavedAt(null), 4000);
    return () => clearTimeout(id);
  }, [savedAt]);

  const upload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") set({ logo: reader.result });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const save = () => {
    const next = { ...d, business: d.business.trim() || "Your cafe", reward: d.reward.trim() || "Free drink" };
    setDesign(next);
    setD(next);
    setSavedAt(Date.now());
  };

  const sample = changeMessage(Math.max(1, d.stamps - 2), d.stamps, d.reward, d.changeTemplate);
  const uploaded = d.logo.startsWith("data:");
  const passes = state.passesInWallet.toLocaleString("en-US");

  return (
    <section className="tw-pass-settings tw-studio">
      <div className="tw-pass-settings-head">
        <div>
          <span className="tw-band-kicker">{from} · Pass Studio</span>
          <h1>Customize your Apple Wallet pass</h1>
          <p>Edit any time. When you save, every guest&rsquo;s card refreshes in Apple Wallet by itself.</p>
        </div>
        <button className="tw-text-link tw-text-link-dark" onClick={onBack}>
          Back to Dashboard
        </button>
      </div>

      <div className="tw-checkout-grid">
        <div className="tw-checkout-form">
          <div className="tw-fieldset">
            <h3>Identity &amp; offer</h3>
            <div className="tw-field-2">
              <label>
                Business name
                <input value={d.business} maxLength={32} onChange={(e) => set({ business: e.target.value })} />
              </label>
              <label>
                Pass subtitle
                <input value={d.subtitle} maxLength={28} placeholder="Loyalty Pass" onChange={(e) => set({ subtitle: e.target.value })} />
              </label>
            </div>
            <div className="tw-field-2">
              <label>
                Member label
                <input value={d.memberLabel} maxLength={16} placeholder="Member" onChange={(e) => set({ memberLabel: e.target.value })} />
              </label>
              <label>
                Reward name
                <input value={d.reward} maxLength={40} onChange={(e) => set({ reward: e.target.value })} />
              </label>
            </div>
            <label>
              Reward terms
              <textarea value={d.rewardNote} maxLength={140} rows={2} onChange={(e) => set({ rewardNote: e.target.value })} />
              <span className="tw-field-help">Shown on the back of the pass.</span>
            </label>
          </div>

          <div className="tw-fieldset">
            <h3>Colors &amp; logo</h3>
            <ColorField d={d} set={set} />
            <div className="tw-field-block">
              <span className="tw-field-label">Logo</span>
              <div className="tw-logo-opts">
                {LOGO_PRESETS.map((id) => (
                  <button type="button" key={id} className={`tw-logo-opt ${d.logo === id ? "is-on" : ""}`} onClick={() => set({ logo: id })} aria-pressed={d.logo === id} title={LOGO_LABELS[id]}>
                    <ShopMark size={34} logo={id} business={d.business} />
                    <span>{LOGO_LABELS[id]}</span>
                  </button>
                ))}
                <button type="button" className={`tw-logo-opt tw-logo-upload ${uploaded ? "is-on" : ""}`} onClick={() => fileRef.current?.click()}>
                  {uploaded ? (
                    <ShopMark size={34} logo={d.logo} />
                  ) : (
                    <span className="tw-logo-plus">
                      <Plus size={16} />
                    </span>
                  )}
                  <span>{uploaded ? "Replace image" : "Upload image"}</span>
                </button>
                <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden onChange={upload} />
              </div>
              {uploaded ? (
                <button type="button" className="tw-text-link tw-logo-remove" onClick={() => set({ logo: "leaf" })}>
                  <Close size={13} /> Remove uploaded logo
                </button>
              ) : (
                <span className="tw-field-help">Square PNG or SVG works best. In this prototype it stays in your browser.</span>
              )}
            </div>
          </div>

          <div className="tw-fieldset">
            <h3>Stamps &amp; style</h3>
            <StampCountField d={d} set={set} />
            <div className="tw-field-block">
              <span className="tw-field-label">Stamp style</span>
              <div className="tw-style-opts">
                {STAMP_STYLES.map((st) => (
                  <button type="button" key={st.id} className={`tw-style-opt ${d.stampStyle === st.id ? "is-on" : ""}`} onClick={() => set({ stampStyle: st.id })} aria-pressed={d.stampStyle === st.id}>
                    <span className="tw-style-swatch">
                      {st.id === "icon" ? (
                        <>
                          <Matcha size={15} />
                          <Cup size={15} />
                        </>
                      ) : st.id === "check" ? (
                        <Check size={16} />
                      ) : st.id === "star" ? (
                        <StarIcon size={15} />
                      ) : (
                        <span className="tw-stamp-dot" />
                      )}
                    </span>
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="tw-fieldset">
            <h3>Lock-screen update message</h3>
            <label>
              Message when a stamp is added
              <input value={d.changeTemplate} maxLength={120} onChange={(e) => set({ changeTemplate: e.target.value })} />
            </label>
            <div className="tw-tokens">
              <span>Insert:</span>
              {["{stamps}", "{total}", "{left}", "{reward}"].map((t) => (
                <button type="button" key={t} onClick={() => set({ changeTemplate: `${d.changeTemplate} ${t}`.trim() })}>
                  {t}
                </button>
              ))}
              {d.changeTemplate !== DEFAULT_CHANGE_TEMPLATE ? (
                <button type="button" className="tw-tokens-reset" onClick={() => set({ changeTemplate: DEFAULT_CHANGE_TEMPLATE })}>
                  Use default
                </button>
              ) : null}
            </div>
            <span className="tw-field-label">Preview on a guest&rsquo;s lock screen</span>
            <div className="tw-lock-preview">
              <LockAlert shop={d.business} message={sample} logo={d.logo} />
            </div>
          </div>
        </div>

        <PassPreview
          d={d}
          footer={
            <div className="tw-studio-actions">
              <button className="tw-pill tw-pill-gold tw-pill-lg tw-pill-block" onClick={save} disabled={!changed && !savedAt}>
                {savedAt ? (
                  <>
                    <Check size={16} /> Saved · update sent to {passes} passes
                  </>
                ) : (
                  "Save Pass Changes"
                )}
              </button>
              <div className="tw-studio-sub">
                <button className="tw-text-link" onClick={() => set({ ...DEFAULT_DESIGN })} disabled={sameDesign(d, DEFAULT_DESIGN)}>
                  <Refresh size={13} /> Reset to Default
                </button>
                {changed ? (
                  <button className="tw-text-link" onClick={() => setD(state.design)}>
                    Discard changes
                  </button>
                ) : (
                  <span>{savedAt ? "Live in Merchant, Customer and Website views" : "No unsaved changes"}</span>
                )}
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}
