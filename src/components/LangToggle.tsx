"use client";
import { useTransition } from "react";
import { setLanguage } from "@/lib/actions";

export default function LangToggle({ lang, label }: { lang: "en" | "vi"; label: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className="lang-toggle"
      disabled={pending}
      onClick={() => start(() => setLanguage(lang === "en" ? "vi" : "en"))}
      aria-label="Change language / Đổi ngôn ngữ"
    >
      🌐 {label}
    </button>
  );
}
