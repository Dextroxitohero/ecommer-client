import Link from "next/link";
import { Search } from "lucide-react";
import { MobileNav } from "@/components/mobile-nav";

const links = [
  { href: "/", title: "Inicio" },
  { href: "/products", title: "Catálogo" },
  { href: "/#categorias", title: "Categorías" },
];

export function StoreHeader() {
  return (
    <header className="border-b">
      <div className="container-page flex min-h-18 items-center justify-between gap-x-2 sm:gap-x-4">
        <div className="md:hidden">
          <MobileNav links={links} />
        </div>
        <Link href="/" className="wordmark">
          NOVA ATELIER
        </Link>
        <nav aria-label="Principal" className="hidden gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:underline">
              {l.title}
            </Link>
          ))}
        </nav>
        <form
          action="/products"
          role="search"
          className="flex items-center border-b"
        >
          <input
            className="w-20 bg-transparent py-2 text-sm sm:w-36"
            aria-label="Buscar productos"
            name="q"
            placeholder="Buscar"
            maxLength={120}
          />
          <button
            className="grid size-11 place-items-center"
            aria-label="Buscar"
          >
            <Search size={17} />
          </button>
        </form>
      </div>
    </header>
  );
}
