"use client";
import Image from "next/image";
import { useState } from "react";
export function CatalogImage({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  return src?.startsWith("/assets/catalog/") && src !== failed ? (
    <Image
      fill
      src={src}
      alt={alt}
      sizes={sizes}
      priority={priority}
      className="object-cover"
      onError={() => setFailed(src)}
    />
  ) : (
    <span
      role="img"
      aria-label={alt + " · imagen no disponible"}
      className="absolute inset-0 grid place-items-center bg-muted text-xs text-muted-foreground"
    >
      Imagen no disponible
    </span>
  );
}
