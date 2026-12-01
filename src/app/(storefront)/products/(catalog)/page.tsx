import Link from "next/link";
import { categories, brands, listProducts } from "@/lib/api/server";
import { CatalogError } from "@/lib/api/errors";
import { ProductList } from "@/features/catalog/product-list";
import { CatalogFilters, Sort } from "@/features/catalog/filters";
import { money } from "@/lib/catalog";
export const metadata = { title: "Catálogo" };
type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export default async function Products({ searchParams }: Props) {
  const raw = await searchParams;
  const query = new URLSearchParams();
  for (const key of [
    "q",
    "category",
    "brand",
    "sort",
    "minPriceCents",
    "maxPriceCents",
    "inStock",
    "page",
    "limit",
  ]) {
    const v = raw[key];
    if (typeof v === "string" && v.trim()) query.set(key, v.trim());
  }
  const [cats, labels, page] = await Promise.all([
    categories(),
    brands(),
    listProducts(query).catch((e) => {
      if (e instanceof CatalogError && e.status === 400) return null;
      throw e;
    }),
  ]);
  const qs = query.toString();
  function href(key: string, value?: string) {
    const p = new URLSearchParams(query);
    p.delete("page");
    if (value) p.set(key, value);
    else p.delete(key);
    return "/products?" + p;
  }
  const chips = [...query].filter(
    ([k]) => !["page", "sort", "limit"].includes(k),
  );
  const names: Record<string, string> = {
    q: "Búsqueda",
    brand: "Marca",
    category: "Categoría",
    minPriceCents: "Mínimo MXN",
    maxPriceCents: "Máximo MXN",
    inStock: "Disponibilidad",
  };
  return (
    <div className="container-page py-12">
      <Link href="/" className="text-sm">
        Inicio
      </Link>
      <h1 className="page-title">Catálogo</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <CatalogFilters
          query={qs}
          active={chips.length}
          categories={cats.data}
          brands={labels.data}
        />
        <section>
          <div className="section-heading">
            <h2>{page ? page.meta.total + " productos" : "Resultados"}</h2>
            <Sort query={qs} />
          </div>
          <div className="mb-5 flex flex-wrap gap-2">
            {chips.map(([k, v]) => (
              <Link
                className="chip hover:bg-accent"
                key={k}
                href={href(k)}
                aria-label={"Quitar filtro " + names[k]}
              >
                {names[k]} ·{" "}
                {k.endsWith("Cents")
                  ? money(Number(v))
                  : k === "inStock"
                    ? v === "true"
                      ? "Disponibles"
                      : "Agotados"
                    : v}{" "}
                ×
              </Link>
            ))}
            {chips.length > 0 && (
              <Link className="underline" href="/products">
                Limpiar todo
              </Link>
            )}
          </div>
          {page?.data.length ? (
            <ProductList products={page.data} />
          ) : (
            <p>
              {page
                ? "No encontramos productos."
                : "Revisa los filtros y el rango de precios."}{" "}
              <Link href="/products" className="underline">
                Restablecer catálogo
              </Link>
            </p>
          )}
          {page && page.meta.totalPages > 0 && (
            <nav
              aria-label="Paginación"
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              {page.meta.page > 1 ? (
                <Link
                  className="chip hover:bg-accent"
                  href={href(
                    "page",
                    String(Math.min(page.meta.totalPages, page.meta.page - 1)),
                  )}
                >
                  ← Anterior
                </Link>
              ) : (
                <span className="chip opacity-40" aria-disabled="true">
                  ← Anterior
                </span>
              )}
              <span aria-current="page">
                Página {page.meta.page} de {page.meta.totalPages}
              </span>
              {page.meta.page < page.meta.totalPages ? (
                <Link
                  className="chip hover:bg-accent"
                  href={href("page", String(page.meta.page + 1))}
                >
                  Siguiente →
                </Link>
              ) : (
                <span className="chip opacity-40" aria-disabled="true">
                  Siguiente →
                </span>
              )}
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
