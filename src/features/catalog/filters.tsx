"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import type { Category } from "@/types/catalog";
type Props = {
  query: string;
  categories: Category[];
  brands: Category[];
  onApplied?: () => void;
};
export const orders = [
  ["newest", "Newest"],
  ["price_asc", "Price: low to high"],
  ["price_desc", "Price: high to low"],
  ["name_asc", "Name A–Z"],
];
function FilterForm({ query, categories, brands, onApplied }: Props) {
  const params = new URLSearchParams(query);
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const values = new URLSearchParams(query);
    for (const field of formRef.current?.elements ?? []) {
      if (!(
        field instanceof HTMLInputElement || field instanceof HTMLSelectElement
      ))
        continue;
      const value = values.get(field.name) ?? "";
      if (field.name === "q" && document.activeElement === field) continue;
      field.value =
        value && field.name.endsWith("Cents")
          ? String(Number(value) / 100)
          : value;
    }
  }, [query]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function submit(form: HTMLFormElement) {
    clearTimeout(timer.current);
    const next = new URLSearchParams(query);
    next.delete("page");
    for (const [name, value] of new FormData(form)) {
      const text = String(value).trim();
      if (!text) next.delete(name);
      else
        next.set(
          name,
          name.endsWith("Cents")
            ? String(Math.round(Number(text) * 100))
            : text,
        );
    }
    router.push("/products?" + next, { scroll: false });
  }
  return (
    <form
      ref={formRef}
      className="filter-form"
      onSubmit={(e) => {
        e.preventDefault();
        submit(e.currentTarget);
        // Only the explicit button closes the mobile sheet; automatic submits keep it open.
        if ((e.nativeEvent as SubmitEvent).submitter) onApplied?.();
      }}
    >
      <label>
        Search
        <input
          name="q"
          defaultValue={params.get("q") ?? ""}
          maxLength={120}
          onChange={(e) => {
            const form = e.target.form!;
            clearTimeout(timer.current);
            timer.current = setTimeout(() => form.requestSubmit(), 300);
          }}
        />
      </label>
      {(
        [
          ["category", "Category", categories],
          ["brand", "Brand", brands],
        ] as const
      ).map(([name, label, items]) => (
        <label key={name}>
          {label}
          <select
            name={name}
            defaultValue={params.get(name) ?? ""}
            onChange={(e) => e.target.form?.requestSubmit()}
          >
            <option value="">All</option>
            {items.map((i) => (
              <option key={i.id} value={i.slug}>
                {i.name}
              </option>
            ))}
          </select>
        </label>
      ))}
      {[
        ["minPriceCents", "Min price (MXN)"],
        ["maxPriceCents", "Max price (MXN)"],
      ].map(([name, label]) => (
        <label key={name}>
          {label}
          <input
            type="number"
            name={name}
            min="0"
            max="1000000"
            step="0.01"
            defaultValue={
              params.has(name) ? Number(params.get(name)) / 100 : ""
            }
          />
        </label>
      ))}
      <label>
        Availability
        <select
          name="inStock"
          defaultValue={params.get("inStock") ?? ""}
          onChange={(e) => e.target.form?.requestSubmit()}
        >
          <option value="">All</option>
          <option value="true">In stock</option>
          <option value="false">Sold out</option>
        </select>
      </label>
      <Button className="min-h-11">Apply filters</Button>
    </form>
  );
}
export function CatalogFilters({
  active,
  ...props
}: Props & { active: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="hidden lg:block">
        <h2 className="mb-5 text-xl font-bold">Filters</h2>
        <FilterForm {...props} />
      </aside>
      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="min-h-11">
              Filters{active > 0 && ` (${active})`}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="overflow-auto p-6"
            aria-describedby={undefined}
          >
            <SheetTitle>Filters</SheetTitle>
            <FilterForm {...props} onApplied={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
export function Sort({ query }: { query: string }) {
  const router = useRouter();
  const params = new URLSearchParams(query);
  return (
    <label>
      Sort by{" "}
      <select
        className="control"
        value={params.get("sort") ?? "newest"}
        onChange={(e) => {
          params.set("sort", e.target.value);
          params.delete("page");
          router.push("/products?" + params, { scroll: false });
        }}
      >
        {orders.map(([v, t]) => (
          <option key={v} value={v}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}
