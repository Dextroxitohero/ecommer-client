import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories, listProducts } from "@/lib/api/server";
import { collectionLink } from "@/lib/catalog";
import { ProductList } from "@/features/catalog/product-list";
import { CatalogImage } from "@/components/catalog-image";
import { categoryImages } from "@/lib/images";
export default async function Home() {
  const [taxonomy, recent] = await Promise.allSettled([
    categories(),
    listProducts(new URLSearchParams({ sort: "newest", limit: "8" })),
  ]);
  const items =
    taxonomy.status === "fulfilled" ? taxonomy.value.data.slice(0, 4) : [];
  return (
    <>
      <section className="hero">
        <Image
          src="/assets/editorial/portada.jpg"
          alt="Modelo con chamarra en un estudio de concreto"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[85%_center] md:object-center"
        />
        <div className="hero-copy">
          <p className="eyebrow">Nueva temporada</p>
          <h1>
            Esencia del
            <br />
            streetwear
          </h1>
          <p className="mt-4 max-w-sm text-base text-neutral-700 md:text-lg">
            Prendas, calzado y accesorios en tonos neutros para combinar por
            capas.
          </p>
          <Link className="action" href="/products">
            Explorar catálogo <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <div className="container-page">
        <section id="categorias" className="collection">
          <h2>Categorías</h2>
          <div className="category-grid">
            {items.map((c) => (
              <Link className="photo" key={c.id} href={collectionLink(c.slug)}>
                <CatalogImage
                  src={categoryImages[c.slug] ?? null}
                  alt={c.name}
                  sizes="(min-width:768px) 25vw,50vw"
                />
                <span className="category-name">{c.name} ↗</span>
              </Link>
            ))}
          </div>
          {!items.length && (
            <p>
              {taxonomy.status === "rejected"
                ? "No se pudieron cargar las categorías."
                : "Aún no hay categorías."}{" "}
              <Link href="/" className="underline">
                Actualizar
              </Link>
            </p>
          )}
        </section>
        <section className="collection">
          <div className="section-heading">
            <h2>Novedades</h2>
            <Link href="/products">Ver todo ↗</Link>
          </div>
          {recent.status === "fulfilled" && recent.value.data.length ? (
            <ProductList products={recent.value.data} />
          ) : (
            <p>
              {recent.status === "rejected"
                ? "No se pudieron cargar las novedades."
                : "Aún no hay productos."}{" "}
              <Link href="/products" className="underline">
                Ver catálogo
              </Link>
            </p>
          )}
        </section>
        <section className="banner">
          <div>
            <p className="eyebrow">Colección</p>
            <h2>{items[0]?.name ?? "Explora el catálogo"}</h2>
            <Link
              className="action"
              href={items[0] ? collectionLink(items[0].slug) : "/products"}
            >
              Explorar colección ↗
            </Link>
          </div>
          {items[0] && (
            <div className="relative min-h-52">
              <CatalogImage
                src={categoryImages[items[0].slug] ?? null}
                alt={items[0].name}
                sizes="45vw"
              />
            </div>
          )}
        </section>
      </div>
    </>
  );
}
