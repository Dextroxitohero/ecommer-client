import Link from "next/link";
import { isDemoAdminEnabled } from "@/lib/config/server";

export function StoreFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="container-page flex flex-wrap items-center justify-between gap-5 py-9 text-sm">
        <Link href="/" className="wordmark">
          NOVA ATELIER
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-5">
          <Link href="/products" className="hover:underline">
            Explore catalog
          </Link>
          <Link href="/#categories" className="hover:underline">
            Categories
          </Link>
          {isDemoAdminEnabled() && (
            <Link href="/admin" className="hover:underline">
              Demo admin
            </Link>
          )}
        </nav>
        <p className="text-muted-foreground">© Local demo · synthetic data</p>
      </div>
    </footer>
  );
}
