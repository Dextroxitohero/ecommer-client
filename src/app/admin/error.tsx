"use client";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
export default function AdminError({ retry }: { retry: () => void }) {
  return (
    <section className="max-w-2xl">
      <h1 className="page-title">Administración</h1>
      <Alert variant="destructive">
        <AlertTitle>No se pudo consultar el listado</AlertTitle>
        <AlertDescription>
          Comprueba que la API local esté en marcha y que el panel esté
          habilitado también en el backend.
        </AlertDescription>
      </Alert>
      <Button className="mt-4" onClick={() => retry()}>
        Reintentar
      </Button>
    </section>
  );
}
