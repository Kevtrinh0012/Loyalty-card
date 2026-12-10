import Link from "next/link";
import { BRAND_NAME } from "@/lib/config";

export default function Header({ title, color }: { title?: string; color?: string }) {
  return (
    <header className="header" style={color ? { background: color } : undefined}>
      <div className="header-inner">
        <Link href="/flows" className="brand">
          {title ?? BRAND_NAME}
        </Link>
        <Link href="/" className="header-link">Prototype</Link>
      </div>
    </header>
  );
}
