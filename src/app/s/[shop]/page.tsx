/**
 * Join page. The QR poster at the counter points here: /s/<shop>
 */
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { getCustomer, getShop } from "@/lib/db";
import { joinShop } from "@/lib/actions";
import { fill, getDict } from "@/lib/i18n";

export default async function JoinPage(props: PageProps<"/s/[shop]">) {
  const { shop: slug } = await props.params;
  const { error } = await props.searchParams;
  const shop = getShop(slug);
  if (!shop) notFound();
  const { lang, t } = await getDict();

  const cardId = (await cookies()).get(`card_${slug}`)?.value;
  const existing = cardId ? getCustomer(cardId) : undefined;

  return (
    <>
      <Header title={shop.name} color={shop.color} />
      <main className="page narrow">
        <h1>{t.joinTitle}</h1>
        <p>{t.joinIntro}</p>

        <div className="reward-box" style={{ borderColor: shop.color }}>
          <div className="small muted">{fill(t.stampsToReward, { n: shop.stampsNeeded })}</div>
          <div className="reward-text">
            🎁 {lang === "vi" ? shop.rewardVi : shop.rewardEn}
          </div>
          {shop.welcomeStamps > 0 && <div className="small">{fill(t.joinGift, { n: shop.welcomeStamps })}</div>}
        </div>

        {existing ? (
          <div className="card">
            <p>{t.alreadyMember}</p>
            <Link className="btn big" href={`/card/${existing.id}`} style={{ background: shop.color }}>
              {t.viewMyCard}
            </Link>
          </div>
        ) : (
          <form action={joinShop.bind(null, slug)} className="card form">
            {error && <p className="alert warn">{lang === "vi" ? "Vui lòng nhập tên và số điện thoại." : "Please enter your name and phone number."}</p>}
            <label>
              {t.yourName}
              <input name="name" required maxLength={40} autoComplete="given-name" />
            </label>
            <label>
              {t.yourPhone}
              <input name="phone" required type="tel" inputMode="tel" maxLength={20} autoComplete="tel" placeholder="(555) 123-4567" />
            </label>
            <label className="check">
              <input type="checkbox" name="sms" />
              <span>{t.smsOptIn}</span>
            </label>
            <button className="btn big" style={{ background: shop.color }}>
              {t.joinButton}
            </button>
            <p className="muted small">{t.privacyNote}</p>
          </form>
        )}
      </main>
    </>
  );
}
