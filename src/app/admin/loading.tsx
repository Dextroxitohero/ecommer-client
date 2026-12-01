import { Skeleton } from "@/components/ui/skeleton";
export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Cargando panel</span>
      <Skeleton className="h-40 w-full" />
    </div>
  );
}
