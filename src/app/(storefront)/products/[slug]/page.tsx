import Link from "next/link";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { notFound } from "next/navigation";
import { getProduct, listProducts } from "@/lib/api/server";
import { CatalogError } from "@/lib/api/errors";
import { Gallery } from "@/features/products/gallery";
import { VariantSelector } from "@/features/products/variant-selector";
import { collectionLink } from "@/lib/catalog";
import type { ProductDetail } from "@/types/catalog";
import { ProductList } from "@/features/catalog/product-list";
type Props = { params: Promise<{ slug: string }> };
async function product(slug: string) {
  try {
    return (await getProduct(slug)).data;
  } catch (e) {
    // 400 = slug con formato inválido: para la URL equivale a un producto inexistente.
    if (e instanceof CatalogError && (e.status === 404 || e.status === 400))
      notFound();
    throw e;
  }
}
export async function generateMetadata({ params }: Props) {
  const p = await product((await params).slug);
  return { title: p.name, description: p.description };
}
export default async function Detail({ params }: Props) {
  const p = await product((await params).slug);
  return (
    <article className="container-page py-10">
      <nav aria-label="Ruta" className="mb-6 text-sm">
        <Link href="/">Inicio</Link> / <Link href="/products">Catálogo</Link> /{" "}
        {p.name}
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Gallery images={p.images} name={p.name} />
        <div>
          <p className="eyebrow">
            {[p.brand?.name, p.category.name].filter(Boolean).join(" / ")}
          </p>
          <h1 className="page-title">{p.name}</h1>
          <VariantSelector variants={p.variants} />
          <Link className="action" href={collectionLink(p.category.slug)}>
            Seguir explorando ↗
          </Link>
        </div>
      </div>
      <section className="collection max-w-3xl">
        <h2>Descripción</h2>
        <p>{p.description}</p>
      </section>
      <Suspense fallback={<RelatedSkeleton />}>
        <RelatedProducts product={p} />
      </Suspense>
    </article>
  );
}

// Consulta secundaria: se resuelve después del 404 y un fallo no oculta el detalle.
async function RelatedProducts({ product }: { product: ProductDetail }) {
  const related = await listProducts(
    new URLSearchParams({ category: product.category.slug, limit: "5" }),
  )
    .then((r) => r.data.filter((v) => v.id !== product.id).slice(0, 4))
    .catch(() => []);
  if (!related.length) return null;
  return (
    <section className="collection">
      <h2>También te puede interesar</h2>
      <ProductList products={related} />
    </section>
  );
}

function RelatedSkeleton() {
  return (
    <div role="status" className="collection">
      <span className="sr-only">Cargando productos relacionados</span>
      <Skeleton className="mb-5 h-8 w-72" />
      <div className="product-grid">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="aspect-[4/5]" />
        ))}
      </div>
    </div>
  );
}
