import type { ApiError } from "@/types/catalog";
const messages: Record<number, string> = {
  400: "Revisa los datos de la solicitud.",
  404: "No se encontró el recurso.",
  409: "El slug ya está en uso.",
  503: "El servicio no está disponible.",
};
export class CatalogError extends Error {
  constructor(
    readonly status: number,
    readonly payload?: ApiError,
  ) {
    super(messages[status] ?? "Ocurrió un error al consultar el catálogo.");
  }
}
