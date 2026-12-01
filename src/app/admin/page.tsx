import Link from "next/link";
import { Card } from "@/components/ui/card";
export default function Admin() {
  return (
    <>
      <h1 className="page-title">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ["categories", "Categories", "View and create categories."],
          ["brands", "Brands", "View and create brands."],
        ].map(([k, title, text]) => (
          <Link key={k} href={"/admin/" + k} className="rounded-xl">
            <Card className="h-full gap-2 p-6 transition-colors hover:bg-muted">
              <h2 className="text-xl font-semibold">{title} ↗</h2>
              <p className="text-sm text-muted-foreground">{text}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
