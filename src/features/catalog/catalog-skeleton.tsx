import { Skeleton } from "@/components/ui/skeleton";
export default function CatalogSkeleton() {
  return (
    <div role="status" className="container-page py-12">
      <span className="sr-only">Cargando catálogo</span>
      <Skeleton className="mb-2 h-4 w-16" />
      <Skeleton className="mb-8 h-10 w-48" />
      <div className="grid items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <div className="hidden space-y-4 lg:block">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-11 w-full" />
          ))}
        </div>
        <Skeleton className="h-11 w-28 lg:hidden" />
        <div>
          <Skeleton className="mb-5 h-9 w-full" />
          <div className="product-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i}>
                <Skeleton className="aspect-[4/5]" />
                <Skeleton className="mt-4 h-3 w-20" />
                <Skeleton className="mt-2 h-4 w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
