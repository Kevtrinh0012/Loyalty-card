"use client";
import { BRAND_NAME } from "@/lib/config";
import { AuthModal } from "./auth";
import Customer from "./Customer";
import Dashboard from "./Dashboard";
import Marketing from "./Marketing";
import Plans from "./Plans";
import { Globe, Layout, Phone, Qr, Refresh } from "./icons";
import { StoreProvider, useStore, type View } from "./store";
import "./prototype.css";

const VIEWS: { key: View; label: string; icon: typeof Globe }[] = [
  { key: "marketing", label: "Website", icon: Globe },
  { key: "dashboard", label: "Merchant", icon: Layout },
  { key: "customer", label: "Customer", icon: Phone },
];

function Switcher() {
  const { state, setView, reset } = useStore();
  return (
    <div className="tw-switcher" role="tablist" aria-label="Prototype views">
      <span className="tw-switcher-brand" title={`${BRAND_NAME} prototype`}>
        <Qr size={14} />
      </span>
      {VIEWS.map(({ key, label, icon: Icon }) => {
        const on = state.view === key || (key === "marketing" && state.view === "plans");
        return (
        <button key={key} role="tab" aria-selected={on} className={on ? "is-on" : ""} onClick={() => setView(key)}>
          <Icon size={15} />
          <span>{label}</span>
        </button>
        );
      })}
      <span className="tw-switcher-sep" />
      <button className="tw-switcher-reset" onClick={reset} title="Reset demo data" aria-label="Reset demo data">
        <Refresh size={15} />
      </button>
    </div>
  );
}

function Views() {
  const { state } = useStore();
  return (
    <div className={`tw-root tw-view-${state.view}`}>
      <Switcher />
      {state.view === "marketing" ? <Marketing /> : null}
      {state.view === "plans" ? <Plans /> : null}
      {state.view === "dashboard" ? <Dashboard /> : null}
      {state.view === "customer" ? <Customer /> : null}
      <AuthModal />
    </div>
  );
}

export default function Prototype() {
  return (
    <StoreProvider>
      <Views />
    </StoreProvider>
  );
}
