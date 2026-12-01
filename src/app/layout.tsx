import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "NOVA ATELIER", template: "%s | NOVA ATELIER" },
  description: "Catálogo de moda y accesorios de NOVA ATELIER.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
