/**
 * Owner dashboard: /owner/<shop>
 * Simple numbers a shop owner cares about: how many joined, how many came back.
 */
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import Header from "@/components/Header";
import PinForm from "@/components/PinForm";
import { getShop, getShopStats } from "@/lib/db";
import { isSignedIn } from "@/lib/auth";
import { ownerSignIn, ownerSignOut } from "@/lib/actions";
import { getDict } from "@/lib/i18n";
import { TIME_ZONE } from "@/lib/config";

export default async function OwnerPage(props: PageProps<"/owner/[shop]">) {
  const { shop: slug } = await props.params;
  const { error } = await props.searchParams;
  const shop = getShop(slug);
  if (!shop) notFound();
  const { lang, t } = await getDict();

  if (!(await isSignedIn("owner", slug))) {
    return (
      <>
        <Header title={`${shop.name} · ${t.ownerTitle}`} color={shop.color} />
        <main className="page narrow">
          <PinForm
            action={ownerSignIn.bind(null, slug)}
            title={t.enterOwnerPin}
            label={t.pin}
            button={t.unlock}
            error={error === "pin" ? t.wrongPin : undefined}
          />
        </main>
      </>
    );
  }

  const s = getShopStats(slug);
  const locale = lang === "vi" ? "vi-VN" : "en-US";
  const maxDay = Math.max(1, ...s.perDay.map((d) => d.stamps + d.joins));

  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
  const joinUrl = `${origin}/s/${slug}`;
  const joinQr = await QRCode.toString(joinUrl, { type: "svg", margin: 1, width: 140 });

  const tiles: [string, string | number][] = [
    [t.members, s.members],
    [t.newThisWeek, s.newMembers7d],
    [t.stampsThisWeek, s.stamps7d],
    [t.visits30, s.stamps30d],
    [t.rewards30, s.redeemed30d],
    [t.rewardsReady, s.rewardsReady],
    [t.returning, `${s.returningPct}%`],
    [t.tapShare, `${s.tapShare}%`],
  ];

  const evLabel = { join: t.evJoin, stamp: t.evStamp, redeem: t.evRedeem } as const;

  return (
    <>
      <Header title={`${shop.name} · ${t.ownerTitle}`} color={shop.color} />
      <main className="page">
        <div className="tiles">
          {tiles.map(([label, value]) => (
            <div key={label} className="tile">
              <div className="tile-value">{value}</div>
              <div className="tile-label">{label}</div>
            </div>
          ))}
        </div>

        <section className="card">
          <h2>{t.last14}</h2>
          <div className="bars" role="img" aria-label={t.last14}>
            {s.perDay.map((d) => (
              <div key={d.day} className="bar-col" title={`${d.day}: ${d.stamps + d.joins}`}>
                <div className="bar-num">{d.stamps + d.joins || ""}</div>
                <div className="bar" style={{ height: `${((d.stamps + d.joins) / maxDay) * 100}%`, background: shop.color }} />
                <div className="bar-day">{new Date(d.day + "T12:00:00").toLocaleDateString(locale, { day: "numeric" })}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="two-col">
          <section className="card">
            <h2>{t.recent}</h2>
            <ul className="activity">
              {s.recent.map((e) => (
                <li key={e.id}>
                  <span>
                    <strong>{e.customerName}</strong> {evLabel[e.type]}
                    {e.type === "stamp" && <span className="pill">{e.source === "tap" ? t.viaTap : t.viaStaff}</span>}
                  </span>
                  <span className="muted small">
                    {new Date(e.at).toLocaleString(locale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE })}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2>{t.links}</h2>
            <div className="qr small-qr" dangerouslySetInnerHTML={{ __html: joinQr }} />
            <p className="small">
              {t.linkJoin}: <code>{joinUrl}</code>
            </p>
            <p className="small">
              {t.linkTap}: <code>{`${origin}/tap/${slug}`}</code>
            </p>
            <p className="small">
              {t.linkStaff}: <code>{`${origin}/staff/${slug}`}</code>
            </p>
          </section>
        </div>

        <form action={ownerSignOut.bind(null, slug)} className="center">
          <button className="btn secondary small-btn">🔒 {t.lockScreen}</button>
        </form>
      </main>
    </>
  );
}
