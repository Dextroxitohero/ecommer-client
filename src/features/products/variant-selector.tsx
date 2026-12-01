"use client";
import { useState } from "react";
import type { Variant } from "@/types/catalog";
import { money } from "@/lib/catalog";
// Sólo los nombres conocidos muestran muestra de color; el resto queda como texto.
const swatches: Record<string, string> = {
  Negro: "#171717",
  Blanco: "#ffffff",
  "Azul marino": "#1f2a44",
  Beige: "#d8c7a8",
  Gris: "#8a8a8a",
  Rojo: "#b3261e",
  "Verde olivo": "#5b5f32",
  Café: "#6b4a2f",
  "Rosa palo": "#e7c3bd",
  Terracota: "#b5562f",
};
function preferred(items: Variant[]) {
  return items.find((v) => v.stock > 0) ?? items[0];
}
export function VariantSelector({ variants }: { variants: Variant[] }) {
  const active = variants.filter((v) => v.isActive);
  const [id, setId] = useState(preferred(active)?.id);
  const picked = active.find((v) => v.id === id) ?? preferred(active);
  if (!picked) return <p>Sin variantes disponibles.</p>;
  return (
    <div className="space-y-5">
      <p className="text-2xl font-semibold">{money(picked.priceCents)}</p>
      {(["color", "size"] as const).map((field) => {
        const values = [...new Set(active.map((v) => v[field]))];
        if (values.every((v) => v === null)) return null;
        return (
          <fieldset key={field}>
            <legend className="text-sm font-medium">
              {field === "color" ? "Color" : "Talla"}
              {picked[field] && (
                <span className="font-normal text-muted-foreground">
                  : {picked[field]}
                </span>
              )}
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {values.map((value) => {
                const options = active.filter(
                  (v) =>
                    v[field] === value &&
                    (field === "color" || v.color === picked.color),
                );
                const next =
                  field === "color"
                    ? (options.find((v) => v.size === picked.size) ??
                      preferred(options))
                    : preferred(options);
                return (
                  <button
                    className="variant"
                    type="button"
                    key={value ?? "none"}
                    aria-pressed={picked[field] === value}
                    disabled={!next}
                    onClick={() => setId(next.id)}
                  >
                    {field === "color" && value && swatches[value] && (
                      <span
                        aria-hidden="true"
                        className="mr-2 size-4 rounded-full border border-neutral-400"
                        style={{ background: swatches[value] }}
                      />
                    )}
                    {value ?? (field === "color" ? "Sin color" : "Única")}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
      <p
        aria-live="polite"
        className={picked.stock > 0 ? "text-success" : "text-destructive"}
      >
        {picked.stock > 0
          ? `Disponible · ${picked.stock} en existencia`
          : "Agotado"}
        <br />
        <small className="text-muted-foreground">SKU {picked.sku}</small>
      </p>
    </div>
  );
}
