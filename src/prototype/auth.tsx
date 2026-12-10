"use client";
/**
 * Owner sign-in / sign-up, shaped like the real Supabase Auth setup: Google
 * OAuth or an email magic link, no passwords. In the prototype nothing is sent.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Close, GoogleG, Lock, Mail } from "./icons";
import { Wordmark } from "./site";
import { useStore } from "./store";

type Stage = "choose" | "google" | "sent";

const planName = (id: string | null) => (id ? id[0].toUpperCase() + id.slice(1) : "30-day");

export function AuthModal() {
  const { state } = useStore();
  if (!state.auth) return null;
  return <AuthDialog key={state.auth} />;
}

function AuthDialog() {
  const { state, signIn, openAuth, setView } = useStore();
  const intent = state.auth ?? "signin";
  const [stage, setStage] = useState<Stage>("choose");
  const [email, setEmail] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const validEmail = /.+@.+\..+/.test(email);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && openAuth(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [openAuth]);

  const finish = () => {
    signIn();
    // sign-up comes after a plan was picked: continue into its checkout
    setView(intent === "signup" ? "plans" : "dashboard");
  };

  const google = () => {
    setStage("google");
    timer.current = setTimeout(finish, 1000);
  };

  const sendLink = (e: FormEvent) => {
    e.preventDefault();
    if (validEmail) setStage("sent");
  };

  return (
    <div className="tw-modal-wrap" onClick={() => openAuth(null)}>
      <div className="tw-auth" role="dialog" aria-label={intent === "signup" ? "Create your owner account" : "Owner sign in"} onClick={(e) => e.stopPropagation()}>
        <button className="tw-icon-btn tw-auth-x" onClick={() => openAuth(null)} aria-label="Close">
          <Close size={16} />
        </button>
        <span className="tw-wordmark tw-auth-mark">
          <Wordmark />
        </span>

        {stage === "sent" ? (
          <div className="tw-auth-sent">
            <span className="tw-auth-mail">
              <Mail size={22} />
            </span>
            <h2>Check your inbox</h2>
            <p>
              We sent a sign-in link to <strong>{email}</strong>. It works once and expires in 1 hour.
            </p>
            <button className="tw-pill tw-pill-gold tw-pill-lg tw-pill-block" onClick={finish}>
              Open the link (demo) <ArrowRight size={16} />
            </button>
            <button className="tw-text-link" onClick={() => setStage("choose")}>
              Use a different email
            </button>
          </div>
        ) : (
          <>
            <h2>{intent === "signup" ? "Create your owner account" : "Welcome back"}</h2>
            <p className="tw-auth-sub">
              {intent === "signup" ? `Then finish checkout for your ${planName(state.pendingPlan)} pilot. No password to remember.` : "Sign in to your dashboard and staff scanner."}
            </p>

            <button className="tw-auth-google" onClick={google} disabled={stage === "google"}>
              {stage === "google" ? (
                <>
                  <span className="tw-spinner" /> Connecting to Google…
                </>
              ) : (
                <>
                  <GoogleG size={18} /> Continue with Google
                </>
              )}
            </button>

            <div className="tw-auth-or">
              <span>or</span>
            </div>

            <form onSubmit={sendLink} className="tw-auth-form">
              <label>
                Work email
                <input type="email" placeholder="you@yourcafe.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={stage === "google"} />
              </label>
              <button className="tw-pill tw-pill-dark tw-pill-lg tw-pill-block" disabled={!validEmail || stage === "google"}>
                <Mail size={16} /> Send sign-in link
              </button>
              <span className="tw-auth-hint">
                <Check size={13} /> No password required. We email you a one-time link.
              </span>
            </form>
          </>
        )}

        <p className="tw-auth-foot">
          <Lock size={12} /> Prototype: nothing is sent. The real app uses Supabase Auth.
        </p>
      </div>
    </div>
  );
}
