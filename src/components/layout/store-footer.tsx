import Link from "next/link";
import { isDemoAdminEnabled } from "@/lib/config/server";

export function StoreFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="container-page flex flex-wrap items-center justify-between gap-5 py-9 text-sm">
        <Link href="/" className="wordmark">
          NOVA ATELIER
        </Link>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-5">
          <Link href="/products" className="hover:underline">
            Explorar catálogo
          </Link>
          <Link href="/#categorias" className="hover:underline">
            Categorías
          </Link>
          {isDemoAdminEnabled() && (
            <Link href="/admin" className="hover:underline">
              Administración demo
            </Link>
          )}
        </nav>
        <p className="text-muted-foreground">© Demo local · datos sintéticos</p>
      </div>
    </footer>
  );
}
