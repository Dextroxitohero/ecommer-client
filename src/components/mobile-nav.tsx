"use client";
import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetClose,
} from "./ui/sheet";
export function MobileNav({
  links,
}: {
  links: { href: string; title: string }[];
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="icon" variant="ghost" aria-label="Abrir navegación">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" aria-describedby={undefined} className="p-6">
        <SheetTitle>Navegación</SheetTitle>
        {links.map((l) => (
          <SheetClose asChild key={l.href}>
            <Link className="py-3" href={l.href}>
              {l.title}
            </Link>
          </SheetClose>
        ))}
      </SheetContent>
    </Sheet>
  );
}
