"use client";
import { ErrorState } from "@/components/error-state";
export default function CatalogError({ retry }: { retry: () => void }) {
  return (
    <ErrorState
      title="Catálogo"
      message="No se pudo cargar el catálogo. Comprueba que la API esté disponible e inténtalo de nuevo."
      retry={retry}
    />
  );
}
