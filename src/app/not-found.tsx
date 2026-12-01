import Link from "next/link";
export default function Missing() {
  return (
    <main className="container-page py-20">
      <p className="eyebrow">404</p>
      <h1 className="page-title">Page not found</h1>
      <Link className="action" href="/products">
        Back to catalog
      </Link>
    </main>
  );
}
