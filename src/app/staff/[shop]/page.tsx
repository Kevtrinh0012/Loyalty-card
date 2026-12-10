/**
 * Staff screen, on the shop's tablet or phone: /staff/<shop>
 * Unlock with the 4-digit staff PIN, then scan a customer's QR (or type their code).
 */
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import PinForm from "@/components/PinForm";
import QrScanner from "@/components/QrScanner";
import { getShop } from "@/lib/db";
import { isSignedIn } from "@/lib/auth";
import { staffLookup, staffSignIn, staffSignOut } from "@/lib/actions";
import { getDict } from "@/lib/i18n";

export default async function StaffPage(props: PageProps<"/staff/[shop]">) {
  const { shop: slug } = await props.params;
  const { error } = await props.searchParams;
  const shop = getShop(slug);
  if (!shop) notFound();
  const { t } = await getDict();

  if (!(await isSignedIn("staff", slug))) {
    return (
      <>
        <Header title={`${shop.name} · ${t.staffTitle}`} color={shop.color} />
        <main className="page narrow">
          <PinForm
            action={staffSignIn.bind(null, slug)}
            title={t.enterPin}
            label={t.pin}
            button={t.unlock}
            error={error === "pin" ? t.wrongPin : undefined}
          />
        </main>
      </>
    );
  }

  return (
    <>
      <Header title={`${shop.name} · ${t.staffTitle}`} color={shop.color} />
      <main className="page narrow">
        <h1>{t.scanCard}</h1>
        {error === "notfound" && <p className="alert warn">{t.notFound}</p>}

        <QrScanner
          formId="lookup"
          labels={{ start: t.startCamera, stop: t.stopCamera, help: t.cameraHelp, error: t.cameraError }}
        />

        <form id="lookup" action={staffLookup.bind(null, slug)} className="card form row-form">
          <label>
            {t.memberCode}
            <input name="code" required autoComplete="off" autoCapitalize="characters" placeholder="ABC123" className="code-input" />
          </label>
          <button className="btn">{t.find}</button>
        </form>

        <form action={staffSignOut.bind(null, slug)} className="center">
          <button className="btn secondary small-btn">🔒 {t.lockScreen}</button>
        </form>
      </main>
    </>
  );
}
