import Link from "next/link";
import { CatalogImage } from "@/components/catalog-image";
import { range } from "@/lib/catalog";
import type { ProductSummary } from "@/types/catalog";
export function ProductList({ products }: { products: ProductSummary[] }) {
  return (
    <ul className="product-grid">
      {products.map((p) => (
        <li key={p.id}>
          <Link
            className="group block"
            href={"/products/" + encodeURIComponent(p.slug)}
          >
            <div className="photo">
              <CatalogImage
                src={p.thumbnailUrl}
                alt={p.name}
                sizes="(min-width:1024px) 25vw, 50vw"
              />
            </div>
            <p className="eyebrow mt-4">{p.brand?.name ?? p.category.name}</p>
            <h3 className="mt-1 text-base font-semibold group-hover:underline">
              {p.name}
            </h3>
            <p>{range(p)}</p>
            <p className="text-xs text-muted-foreground">
              {p.inStock ? "Disponible" : "Agotado"}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
