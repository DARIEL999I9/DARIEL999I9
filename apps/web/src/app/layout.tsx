import type { Metadata } from "next";
import { MARCA } from "@/config/marca";
import "./globals.css";

export const metadata: Metadata = {
  title: MARCA.nombre,
  description: MARCA.descripcionCorta,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={MARCA.idioma}>
      <body>{children}</body>
    </html>
  );
}
