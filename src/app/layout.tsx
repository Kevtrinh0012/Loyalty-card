import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BRAND_NAME } from "@/lib/config";
import { getLang } from "@/lib/i18n";

export const metadata: Metadata = {
  title: `${BRAND_NAME} – loyalty card demo`,
  description: "Digital stamp card for local shops. Demo.",
  robots: { index: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f2a37",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
