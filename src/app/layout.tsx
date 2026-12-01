import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "NOVA ATELIER", template: "%s | NOVA ATELIER" },
  description: "Fashion and accessories catalog by NOVA ATELIER.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
