import { listAdmin, type Resource } from "@/lib/api/server";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableHead,
  TableHeader,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { CreateDialog } from "./create-dialog";
import { isDemoAdminEnabled } from "@/lib/config/server";
import { notFound } from "next/navigation";
export async function ItemTable({ resource }: { resource: Resource }) {
  if (!isDemoAdminEnabled()) notFound();
  const { data } = await listAdmin(resource);
  const title = resource === "categories" ? "Categorías" : "Marcas";
  return (
    <>
      <p className="text-sm text-muted-foreground">Administración / {title}</p>
      <div className="section-heading">
        <h1 className="page-title mb-0">{title}</h1>
        <CreateDialog resource={resource} />
      </div>
      <Card className="mt-6 py-0">
        {data.length ? (
          <Table className="min-w-[480px]">
            <TableHeader>
              <TableRow>
                {["Nombre", "Slug", "Estado"].map((v) => (
                  <TableHead key={v} className="px-4">
                    {v}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium">{i.name}</TableCell>
                  <TableCell className="font-mono text-xs">{i.slug}</TableCell>
                  <TableCell>
                    <Badge variant={i.isActive ? "default" : "secondary"}>
                      {i.isActive ? "Activo" : "Inactivo"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="p-6 text-muted-foreground">
            Aún no hay registros. Usa el botón de alta para crear el primero.
          </p>
        )}
      </Card>
    </>
  );
}
