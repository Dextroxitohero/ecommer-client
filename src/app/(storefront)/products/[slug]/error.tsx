"use client";
import { ErrorState } from "@/components/error-state";
export default function ProductError({ retry }: { retry: () => void }) {
  return (
    <ErrorState
      title="Product"
      message="The product could not be loaded. The service did not respond; please try again in a moment."
      retry={retry}
    />
  );
}
