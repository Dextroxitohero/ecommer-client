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
          alt="Model wearing a jacket in a concrete studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[85%_center] md:object-center"
        />
        <div className="hero-copy">
          <p className="eyebrow">New season</p>
          <h1>
            Streetwear
            <br />
            essentials
          </h1>
          <p className="mt-4 max-w-sm text-base text-neutral-700 md:text-lg">
            Clothing, footwear and accessories in neutral tones, made for
            layering.
          </p>
          <Link className="action" href="/products">
            Explore catalog <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <div className="container-page">
        <section id="categories" className="collection">
          <h2>Categories</h2>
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
                ? "Categories could not be loaded."
                : "No categories yet."}{" "}
              <Link href="/" className="underline">
                Refresh
              </Link>
            </p>
          )}
        </section>
        <section className="collection">
          <div className="section-heading">
            <h2>New arrivals</h2>
            <Link href="/products">View all ↗</Link>
          </div>
          {recent.status === "fulfilled" && recent.value.data.length ? (
            <ProductList products={recent.value.data} />
          ) : (
            <p>
              {recent.status === "rejected"
                ? "New arrivals could not be loaded."
                : "No products yet."}{" "}
              <Link href="/products" className="underline">
                View catalog
              </Link>
            </p>
          )}
        </section>
        <section className="banner">
          <div>
            <p className="eyebrow">Collection</p>
            <h2>{items[0]?.name ?? "Explore the catalog"}</h2>
            <Link
              className="action"
              href={items[0] ? collectionLink(items[0].slug) : "/products"}
            >
              Explore collection ↗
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
