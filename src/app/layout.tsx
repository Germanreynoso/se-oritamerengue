import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Norican, Gloock } from "next/font/google";
import { negocio, urlSitio } from "@/config/negocio";
import "./globals.css";

const serif = Gloock({ weight: "400", subsets: ["latin"], variable: "--fuente-serif" });
const mano = Norican({ weight: "400", subsets: ["latin"], variable: "--fuente-mano" });
const sans = Alegreya_Sans({ weight: ["400", "700"], subsets: ["latin"], variable: "--fuente-sans" });

const titulo = `${negocio.nombre} | Panadería y pastelería artesanal`;

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: titulo,
  description: negocio.descripcion,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: negocio.nombre,
    title: titulo,
    description: negocio.descripcion,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fbf3e5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" data-scroll-behavior="smooth" className={`${serif.variable} ${mano.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
