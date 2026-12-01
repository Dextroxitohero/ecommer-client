"use client";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
export default function AdminError({ retry }: { retry: () => void }) {
  return (
    <section className="max-w-2xl">
      <h1 className="page-title">Admin</h1>
      <Alert variant="destructive">
        <AlertTitle>The list could not be loaded</AlertTitle>
        <AlertDescription>
          Check that the local API is running and that the admin panel is also
          enabled in the backend.
        </AlertDescription>
      </Alert>
      <Button className="mt-4" onClick={() => retry()}>
        Retry
      </Button>
    </section>
  );
}
