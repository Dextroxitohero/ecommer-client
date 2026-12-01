import Link from "next/link";
import { notFound } from "next/navigation";
import { isDemoAdminEnabled } from "@/lib/config/server";
import { MobileNav } from "@/components/mobile-nav";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};
const links = [
  { href: "/admin", title: "Dashboard" },
  { href: "/admin/categories", title: "Categories" },
  { href: "/admin/brands", title: "Brands" },
];
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isDemoAdminEnabled()) notFound();
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="hidden bg-muted p-8 lg:block">
        <Link className="wordmark" href="/admin">
          NOVA ATELIER
        </Link>
        <nav className="mt-10 grid gap-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.title}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between gap-3 border-b p-4 text-sm md:px-8">
          <div className="lg:hidden">
            <MobileNav links={links} />
          </div>
          <span>Local demo environment</span>
          <Link href="/">Back to catalog</Link>
        </header>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
