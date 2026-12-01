// Paths shared with the backend's seeds/image-manifest.json.
export const categoryImages: Record<string, string> = Object.fromEntries(
  [
    "footwear",
    "tops-and-t-shirts",
    "pants",
    "dresses-and-skirts",
    "jackets-and-coats",
    "bags-and-backpacks",
    "accessories",
    "jewelry",
  ].map((slug) => [slug, `/assets/catalog/${slug}/${slug}-01.jpg`]),
);
