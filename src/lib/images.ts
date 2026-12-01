// Rutas compartidas con seeds/image-manifest.json del backend.
export const categoryImages: Record<string, string> = Object.fromEntries(
  [
    "calzado",
    "camisetas-y-tops",
    "pantalones",
    "vestidos-y-faldas",
    "chamarras-y-abrigos",
    "bolsos-y-mochilas",
    "accesorios",
    "joyeria",
  ].map((slug) => [slug, `/assets/catalog/${slug}/${slug}-01.jpg`]),
);
