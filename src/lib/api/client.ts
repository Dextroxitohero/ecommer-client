"use client";
import axios from "axios";
import { CatalogError } from "./errors";
import type {
  CatalogItemCreate,
  Result,
  Category,
  ApiError,
} from "@/types/catalog";
const adminClient = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000/api/v1",
  timeout: 10000,
});
export async function createItem(
  resource: "categories" | "brands",
  item: CatalogItemCreate,
) {
  try {
    return (
      await adminClient.post<Result<Category>>("/admin/" + resource, item)
    ).data;
  } catch (e) {
    if (axios.isAxiosError<ApiError>(e))
      throw new CatalogError(e.response?.status ?? 503, e.response?.data);
    throw e;
  }
}
