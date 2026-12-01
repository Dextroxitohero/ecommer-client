import Link from "next/link";
export default function Missing() {
  return (
    <main className="container-page py-20">
      <p className="eyebrow">404</p>
      <h1 className="page-title">Página no encontrada</h1>
      <Link className="action" href="/products">
        Volver al catálogo
      </Link>
    </main>
  );
}
