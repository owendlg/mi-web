import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";

const fuenteTitulos = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--fuente-titulos",
  display: "swap",
});

const fuenteTexto = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--fuente-texto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FARMADON | Tu farmacia digital",
  description: "FARMADON: productos de cuidado personal, bienestar y farmacia en un solo lugar.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${fuenteTitulos.variable} ${fuenteTexto.variable}`}>
        {children}
        <Toaster theme="light" position="bottom-right" richColors />
      </body>
    </html>
  );
}
