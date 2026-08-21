import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import MetaPixel from "./components/MetaPixel";
import { isPixelConfigured, metaPixelId } from "../afiliado.config";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bonecas de Pano com Moldes",
  description:
    "Crie bonecas de pano com 29 projetos, moldes prontos para imprimir e guias ilustradas em PDF.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  other: isPixelConfigured
    ? {
        "facebook-pixel-id": metaPixelId,
      }
    : {},
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${fraunces.variable}`}>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
