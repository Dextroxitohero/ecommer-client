"use client";
import { useState } from "react";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CatalogImage } from "@/components/catalog-image";
import type { ProductImage } from "@/types/catalog";
export function Gallery({
  images,
  name,
}: {
  images: ProductImage[];
  name: string;
}) {
  const [index, setIndex] = useState(0);
  const sorted = [...images].sort((a, b) => a.position - b.position);
  const item = sorted[index];
  return (
    <div className="gallery">
      {sorted.length > 1 && (
        <div className="thumbnails">
          {sorted.map((img, i) => (
            <button
              className="photo"
              key={img.id}
              aria-label={"Ver imagen " + (i + 1)}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <CatalogImage src={img.url} alt={img.alt} sizes="80px" />
            </button>
          ))}
        </div>
      )}
      <div className="photo grow">
        <CatalogImage
          priority
          src={item?.url ?? null}
          alt={item?.alt || name}
          sizes="(min-width:1024px) 53vw,100vw"
        />
        {item && (
          <Dialog>
            <DialogTrigger
              className="absolute bottom-3 right-3 rounded-full bg-white p-3"
              aria-label="Ampliar imagen"
            >
              <Expand size={18} />
            </DialogTrigger>
            <DialogContent
              className="sm:max-w-2xl"
              aria-describedby={undefined}
            >
              <DialogTitle>{name}</DialogTitle>
              <div className="relative mx-auto aspect-[4/5] max-h-[72vh] w-full [&_img]:object-contain">
                <CatalogImage src={item.url} alt={item.alt} sizes="80vw" />
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}
