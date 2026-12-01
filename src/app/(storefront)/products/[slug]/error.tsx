"use client";
import { ErrorState } from "@/components/error-state";
export default function ProductError({ retry }: { retry: () => void }) {
  return (
    <ErrorState
      title="Producto"
      message="No se pudo cargar el producto. El servicio no respondió; inténtalo de nuevo en unos momentos."
      retry={retry}
    />
  );
}
