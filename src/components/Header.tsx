import Link from "next/link";
import LangToggle from "./LangToggle";
import { BRAND_NAME } from "@/lib/config";
import { getDict } from "@/lib/i18n";

export default async function Header({ title, color }: { title?: string; color?: string }) {
  const { lang, t } = await getDict();
  return (
    <header className="header" style={color ? { background: color } : undefined}>
      <div className="header-inner">
        <Link href="/" className="brand">
          {title ?? BRAND_NAME}
        </Link>
        <LangToggle lang={lang} label={t.switchTo} />
      </div>
    </header>
  );
}
