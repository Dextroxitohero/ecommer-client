"use client";
import Link from "next/link";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ErrorState({
  title,
  message,
  retry,
}: {
  title: string;
  message: string;
  retry: () => void;
}) {
  return (
    <section className="container-page max-w-2xl py-16">
      <h1 className="page-title">{title}</h1>
      <Alert variant="destructive">
        <AlertTitle>Error de conexión</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button onClick={() => retry()}>
          <RotateCw /> Reintentar
        </Button>
        <Link className="underline" href="/products">
          Ir al catálogo
        </Link>
      </div>
    </section>
  );
}
