import type { ApiError } from "@/types/catalog";
const messages: Record<number, string> = {
  400: "Please review the request data.",
  404: "Resource not found.",
  409: "The slug is already in use.",
  503: "The service is unavailable.",
};
export class CatalogError extends Error {
  constructor(
    readonly status: number,
    readonly payload?: ApiError,
  ) {
    super(messages[status] ?? "An error occurred while querying the catalog.");
  }
}
