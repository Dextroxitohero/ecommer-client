import "server-only";
import { cache } from "react";
import { apiBaseUrl, isDemoAdminEnabled } from "@/lib/config/server";
import type {
  Category,
  Brand,
  ProductSummary,
  Page,
  Result,
  ProductDetail,
} from "@/types/catalog";
import { CatalogError } from "./errors";
export type Resource = "categories" | "brands";
async function read<T>(path: string): Promise<T> {
  try {
    const res = await fetch(apiBaseUrl.replace(/\/$/, "") + path, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok)
      throw new CatalogError(
        res.status,
        await res.json().catch(() => undefined),
      );
    return await res.json();
  } catch (e) {
    if (e instanceof CatalogError) throw e;
    throw new CatalogError(e instanceof SyntaxError ? 500 : 503);
  }
}
export const categories = () => read<Result<Category[]>>("/categories");
export const brands = () => read<Result<Brand[]>>("/brands");
export const listProducts = (params = new URLSearchParams()) =>
  read<Page<ProductSummary>>("/products?" + params);
export const getProduct = cache((slug: string) =>
  read<Result<ProductDetail>>("/products/" + encodeURIComponent(slug)),
);
export function listAdmin(resource: Resource) {
  if (!isDemoAdminEnabled()) throw new CatalogError(404);
  return read<Result<Category[]>>("/admin/" + resource);
}
