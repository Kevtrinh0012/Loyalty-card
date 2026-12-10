import Link from "next/link";
import Header from "@/components/Header";
import { readData } from "@/lib/db";
import { resetDemo } from "@/lib/actions";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function Home(props: PageProps<"/flows">) {
  const { reset } = await props.searchParams;
  const { shops } = readData();

  return (
    <>
      <Header />
      <main className="page">
        <section className="hero">
          <h1>{BRAND_NAME}</h1>
          <p className="lead">{BRAND_TAGLINE}</p>
          <p className="muted">
            Working flows for testing on a real phone: join page, NFC tap link, staff screen and owner page. Made-up data.{" "}
            <Link href="/">Back to the prototype</Link>
          </p>
          {reset && <p className="alert ok">Demo data reset.</p>}
        </section>

        {shops.map((shop) => (
          <section key={shop.slug} className="card shop-card" style={{ borderTopColor: shop.color }}>
            <h2>{shop.name}</h2>
            <p className="muted small">
              {shop.niche} · {shop.stampsNeeded} stamps → {shop.reward}
            </p>
            <ol className="steps">
              <li>
                <Link href={`/s/${shop.slug}`}>1. Customer joins (scan QR)</Link>
              </li>
              <li>
                <Link href={`/tap/${shop.slug}`} prefetch={false}>
                  2. Pretend NFC tap (adds a stamp)
                </Link>
              </li>
              <li>
                <Link href={`/staff/${shop.slug}`}>
                  3. Staff screen <span className="pill">PIN {shop.staffPin}</span>
                </Link>
              </li>
              <li>
                <Link href={`/owner/${shop.slug}`}>
                  4. Owner dashboard <span className="pill">PIN {shop.ownerPin}</span>
                </Link>
              </li>
            </ol>
            <p className="muted small">
              Member code with a reward ready, to try redeeming: 
              <code>{shop.slug === "lotus-nails" ? "DEMO88" : "DEMO10"}</code>
            </p>
          </section>
        ))}

        <form action={resetDemo} className="center">
          <button className="btn secondary small-btn">Reset demo data</button>
        </form>
      </main>
    </>
  );
}
