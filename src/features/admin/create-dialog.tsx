"use client";
import { useRef, useState, useId } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { createItem } from "@/lib/api/client";
import { CatalogError } from "@/lib/api/errors";

type Field = "name" | "slug" | "isActive";
type FieldErrors = Partial<Record<Field, string>>;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function toSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/, "");
}

function validate(name: string, slug: string): FieldErrors {
  const errors: FieldErrors = {};
  const n = name.trim();
  if (n.length < 2 || n.length > 120)
    errors.name = "El nombre debe tener entre 2 y 120 caracteres.";
  if (slug.length < 2 || slug.length > 120)
    errors.slug = "El slug debe tener entre 2 y 120 caracteres.";
  else if (!SLUG.test(slug))
    errors.slug =
      "Usa minúsculas sin acentos, números y guiones simples entre palabras.";
  return errors;
}

export function CreateDialog({
  resource,
}: {
  resource: "categories" | "brands";
}) {
  const router = useRouter();
  const id = useId();
  const [open, setOpen] = useState(false),
    [name, setName] = useState(""),
    [slug, setSlug] = useState(""),
    [manual, setManual] = useState(false),
    [active, setActive] = useState(true),
    [busy, setBusy] = useState(false),
    [fields, setFields] = useState<FieldErrors>({}),
    [error, setError] = useState(""),
    [success, setSuccess] = useState("");
  const guard = useRef(false);
  const noun = resource === "categories" ? "categoría" : "marca";
  const title = resource === "categories" ? "Nueva categoría" : "Nueva marca";

  function toggle(value: boolean) {
    if (guard.current) return;
    setOpen(value);
    if (value) {
      setName("");
      setSlug("");
      setManual(false);
      setActive(true);
      setFields({});
      setError("");
      setSuccess("");
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (guard.current) return;
    const invalid = validate(name, slug);
    setFields(invalid);
    setError("");
    if (Object.keys(invalid).length) return;
    guard.current = true;
    setBusy(true);
    try {
      const created = await createItem(resource, {
        name: name.trim(),
        slug,
        isActive: active,
      });
      setOpen(false);
      setSuccess(`Se creó la ${noun} «${created.data.name}».`);
      router.refresh();
    } catch (err) {
      if (err instanceof CatalogError && err.status === 409) {
        setFields({ slug: "Ya existe un registro con este slug." });
      } else if (err instanceof CatalogError && err.status === 400) {
        // Los mensajes de la API están en inglés; se muestran textos en español por campo.
        const texts: FieldErrors = {
          name: "La API rechazó el nombre: usa entre 2 y 120 caracteres.",
          slug: "La API rechazó el slug: minúsculas, números y guiones simples.",
          isActive: "La API rechazó el estado activo.",
        };
        const next: FieldErrors = {};
        for (const d of err.payload?.error.details ?? []) {
          if (d.field in texts)
            next[d.field as Field] = texts[d.field as Field];
        }
        setFields(next);
        if (!Object.keys(next).length) setError(err.message);
      } else if (err instanceof CatalogError && err.status === 404) {
        setError(
          "La API no tiene habilitado el panel de administración (ENABLE_DEMO_ADMIN).",
        );
      } else {
        setError(
          err instanceof CatalogError
            ? err.message + " Inténtalo de nuevo."
            : "No se pudo guardar. Inténtalo de nuevo.",
        );
      }
    } finally {
      guard.current = false;
      setBusy(false);
    }
  }

  const describe = (f: Field) => (fields[f] ? `${id}-${f}-error` : undefined);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span role="status" aria-live="polite" className="text-sm text-success">
        {success}
      </span>
      <Dialog open={open} onOpenChange={toggle}>
        <DialogTrigger asChild>
          <Button>
            <Plus /> {title}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            El slug se sugiere a partir del nombre y puedes editarlo antes de
            guardar.
          </DialogDescription>
          <form className="grid gap-4" noValidate onSubmit={submit}>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-name`}>Nombre</Label>
              <Input
                id={`${id}-name`}
                maxLength={120}
                autoComplete="off"
                value={name}
                aria-invalid={!!fields.name}
                aria-describedby={describe("name")}
                onChange={(e) => {
                  setName(e.target.value);
                  if (!manual) setSlug(toSlug(e.target.value));
                }}
              />
              {fields.name && (
                <p id={`${id}-name-error`} className="text-sm text-destructive">
                  {fields.name}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-slug`}>Slug</Label>
              <Input
                id={`${id}-slug`}
                maxLength={120}
                autoComplete="off"
                spellCheck={false}
                value={slug}
                aria-invalid={!!fields.slug}
                aria-describedby={describe("slug")}
                onChange={(e) => {
                  setManual(true);
                  setSlug(e.target.value);
                }}
              />
              {fields.slug && (
                <p id={`${id}-slug-error`} className="text-sm text-destructive">
                  {fields.slug}
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id={`${id}-active`}
                checked={active}
                onCheckedChange={setActive}
                aria-describedby={describe("isActive")}
              />
              <Label htmlFor={`${id}-active`}>
                {active ? "Activo" : "Inactivo"}
              </Label>
            </div>
            {fields.isActive && (
              <p
                id={`${id}-isActive-error`}
                className="text-sm text-destructive"
              >
                {fields.isActive}
              </p>
            )}
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            {Object.keys(fields).length > 0 && (
              <p role="alert" className="sr-only">
                Revisa los campos marcados.
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => toggle(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={busy} aria-busy={busy}>
                {busy ? "Guardando…" : "Guardar"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
