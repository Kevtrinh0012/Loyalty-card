import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page narrow center">
      <h1>Not found · Không tìm thấy</h1>
      <p className="muted">This shop or card doesn&apos;t exist. Trang này không tồn tại.</p>
      <Link className="btn" href="/">
        Home · Trang chủ
      </Link>
    </main>
  );
}
