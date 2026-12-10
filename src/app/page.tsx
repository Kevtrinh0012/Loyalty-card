import Link from "next/link";
import Header from "@/components/Header";
import { readData } from "@/lib/db";
import { resetDemo } from "@/lib/actions";
import { BRAND_NAME, BRAND_TAGLINE_EN, BRAND_TAGLINE_VI } from "@/lib/config";
import { getLang } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Home(props: PageProps<"/">) {
  const lang = await getLang();
  const { reset } = await props.searchParams;
  const { shops } = readData();
  const vi = lang === "vi";

  return (
    <>
      <Header />
      <main className="page">
        <section className="hero">
          <h1>{BRAND_NAME}</h1>
          <p className="lead">{vi ? BRAND_TAGLINE_VI : BRAND_TAGLINE_EN}</p>
          <p className="muted">
            {vi
              ? "Đây là bản demo. Dữ liệu là giả. Chọn một tiệm bên dưới và thử từng màn hình."
              : "This is a demo with made-up data. Pick a shop below and try each screen."}
          </p>
          {reset && <p className="alert ok">{vi ? "Đã làm mới dữ liệu demo." : "Demo data reset."}</p>}
        </section>

        {shops.map((shop) => (
          <section key={shop.slug} className="card shop-card" style={{ borderTopColor: shop.color }}>
            <h2>{shop.name}</h2>
            <p className="muted small">
              {shop.niche} · {shop.stampsNeeded} {vi ? "dấu" : "stamps"} → {vi ? shop.rewardVi : shop.rewardEn}
            </p>
            <ol className="steps">
              <li>
                <Link href={`/s/${shop.slug}`}>{vi ? "1. Khách tham gia (quét QR)" : "1. Customer joins (scan QR)"}</Link>
              </li>
              <li>
                <Link href={`/tap/${shop.slug}`} prefetch={false}>
                  {vi ? "2. Giả lập chạm NFC (thêm dấu)" : "2. Pretend NFC tap (adds a stamp)"}
                </Link>
              </li>
              <li>
                <Link href={`/staff/${shop.slug}`}>
                  {vi ? "3. Màn hình nhân viên" : "3. Staff screen"} <span className="pill">PIN {shop.staffPin}</span>
                </Link>
              </li>
              <li>
                <Link href={`/owner/${shop.slug}`}>
                  {vi ? "4. Trang chủ tiệm" : "4. Owner dashboard"} <span className="pill">PIN {shop.ownerPin}</span>
                </Link>
              </li>
            </ol>
            <p className="muted small">
              {vi ? "Mã khách có quà sẵn để thử đổi quà: " : "Member code with a reward ready, to try redeeming: "}
              <code>{shop.slug === "lotus-nails" ? "DEMO88" : "DEMO10"}</code>
            </p>
          </section>
        ))}

        <form action={resetDemo} className="center">
          <button className="btn secondary small-btn">{vi ? "Làm mới dữ liệu demo" : "Reset demo data"}</button>
        </form>
      </main>
    </>
  );
}
