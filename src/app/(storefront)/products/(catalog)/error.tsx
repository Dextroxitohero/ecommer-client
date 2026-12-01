"use client";
import { ErrorState } from "@/components/error-state";
export default function CatalogError({ retry }: { retry: () => void }) {
  return (
    <ErrorState
      title="Catalog"
      message="The catalog could not be loaded. Check that the API is available and try again."
      retry={retry}
    />
  );
}
