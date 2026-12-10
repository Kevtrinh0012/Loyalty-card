/**
 * Staff view of one customer: add a stamp or give the reward.
 */
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Header from "@/components/Header";
import { getCustomer, getShop } from "@/lib/db";
import { isSignedIn } from "@/lib/auth";
import { staffAddStamp, staffRedeem } from "@/lib/actions";
import { fill, getDict } from "@/lib/i18n";

export default async function StaffCustomerPage(props: PageProps<"/staff/[shop]/c/[cardId]">) {
  const { shop: slug, cardId } = await props.params;
  const { done } = await props.searchParams;
  const shop = getShop(slug);
  if (!shop) notFound();
  if (!(await isSignedIn("staff", slug))) redirect(`/staff/${slug}`);

  const customer = getCustomer(cardId);
  if (!customer || customer.shopSlug !== slug) notFound();
  const { lang, t } = await getDict();
  const ready = customer.stamps >= shop.stampsNeeded;

  return (
    <>
      <Header title={`${shop.name} · ${t.staffTitle}`} color={shop.color} />
      <main className="page narrow">
        {done === "stamp" && <p className="alert ok">✅ {t.stamped}</p>}
        {done === "redeem" && <p className="alert ok">🎉 {t.redeemed}</p>}
        {done === "full" && <p className="alert warn">{t.cardFull}</p>}

        <div className="card">
          <h1 className="no-margin">{customer.name}</h1>
          <p className="muted small">
            {fill(t.member, { date: new Date(customer.joinedAt).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US") })} ·{" "}
            <code>{customer.memberCode}</code>
          </p>
          <div className="big-count" style={{ color: shop.color }}>
            {fill(t.stampsOf, { have: customer.stamps, need: shop.stampsNeeded })}
          </div>
          <div className="progress">
            <div style={{ width: `${(customer.stamps / shop.stampsNeeded) * 100}%`, background: shop.color }} />
          </div>
          {ready && (
            <p className="alert ok">
              🎁 {lang === "vi" ? shop.rewardVi : shop.rewardEn}
            </p>
          )}
        </div>

        <div className="actions">
          {ready ? (
            <form action={staffRedeem.bind(null, slug, customer.id)}>
              <button className="btn big" style={{ background: shop.color }}>
                🎁 {t.redeem}
              </button>
            </form>
          ) : (
            <form action={staffAddStamp.bind(null, slug, customer.id)}>
              <button className="btn big" style={{ background: shop.color }}>
                ★ {t.addStamp}
              </button>
            </form>
          )}
          <Link href={`/staff/${slug}`} className="btn secondary big">
            {t.done}
          </Link>
        </div>
      </main>
    </>
  );
}
