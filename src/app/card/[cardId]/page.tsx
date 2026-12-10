/**
 * The customer's stamp card. In the real product this is what goes into
 * Apple / Google Wallet; in the demo it is this web page.
 */
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import Header from "@/components/Header";
import { getCustomer, getShop } from "@/lib/db";
import { BRAND_NAME } from "@/lib/config";
import { fill, getDict } from "@/lib/i18n";

export default async function CardPage(props: PageProps<"/card/[cardId]">) {
  const { cardId } = await props.params;
  const sp = await props.searchParams;
  const customer = getCustomer(cardId);
  if (!customer) notFound();
  const shop = getShop(customer.shopSlug)!;
  const { lang, t } = await getDict();

  const ready = customer.stamps >= shop.stampsNeeded;
  const qrSvg = await QRCode.toString(`lc:${customer.id}`, { type: "svg", margin: 1, width: 220 });

  let notice: { kind: "ok" | "warn"; text: string } | null = null;
  if (sp.welcome) notice = { kind: "ok", text: fill(t.joinGift, { n: shop.welcomeStamps }) };
  if (sp.tap === "stamped") notice = { kind: "ok", text: t.stampAdded };
  if (sp.tap === "cooldown") notice = { kind: "warn", text: fill(t.cooldown, { n: String(sp.min ?? "") }) };
  if (sp.tap === "full") notice = { kind: "warn", text: t.cardFull };

  return (
    <>
      <Header title={shop.name} color={shop.color} />
      <main className="page narrow">
        {notice && <p className={`alert ${notice.kind}`}>{notice.text}</p>}

        <div className="stamp-card" style={{ background: shop.color }}>
          <div className="stamp-card-top">
            <span>{t.yourCard}</span>
            <span className="small">{fill(t.hi, { name: customer.name })}</span>
          </div>
          <div className="stamps" style={{ gridTemplateColumns: `repeat(${shop.stampsNeeded > 8 ? 5 : 4}, 1fr)` }}>
            {Array.from({ length: shop.stampsNeeded }, (_, i) => (
              <div key={i} className={`stamp ${i < customer.stamps ? "filled" : ""}`}>
                {i < customer.stamps ? "★" : i === shop.stampsNeeded - 1 ? "🎁" : ""}
              </div>
            ))}
          </div>
          <div className="stamp-card-bottom">
            <strong>{fill(t.stampsOf, { have: customer.stamps, need: shop.stampsNeeded })}</strong>
            <span className="small">
              {t.rewardIs}: {lang === "vi" ? shop.rewardVi : shop.rewardEn}
            </span>
          </div>
        </div>

        <p className={`center ${ready ? "alert ok" : ""}`}>
          {ready ? t.rewardReady : fill(t.moreToGo, { n: shop.stampsNeeded - customer.stamps })}
        </p>

        <div className="card center">
          <p className="small muted">{t.showStaff}</p>
          <div className="qr" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          <p className="small muted">
            {t.orCode}: <code className="member-code">{customer.memberCode}</code>
          </p>
        </div>

        <div className="wallet-buttons">
          <button className="btn wallet" disabled title={t.walletSoon}>
            {t.addApple}
          </button>
          <button className="btn wallet" disabled title={t.walletSoon}>
            {t.addGoogle}
          </button>
          <p className="small muted">{t.walletSoon}</p>
        </div>

        <p className="small muted center">{fill(t.tapHint, { brand: BRAND_NAME })}</p>
        {customer.rewardsRedeemed > 0 && (
          <p className="small muted center">{fill(t.rewardsSoFar, { n: customer.rewardsRedeemed })}</p>
        )}
      </main>
    </>
  );
}
