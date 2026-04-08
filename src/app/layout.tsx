import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Colorímetro — Paint Formula Finder",
  description:
    "Introduce un valor RGB o HEX y obtén las fórmulas de pintura más cercanas del dataset, con ajustes proporcionales hacia tu color objetivo.",
  keywords: ["pintura", "colorimetría", "fórmula", "RGB", "tinte", "paint formula"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
