import { Skeleton } from "@/components/ui/skeleton";
export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Loading dashboard</span>
      <Skeleton className="h-40 w-full" />
    </div>
  );
}
