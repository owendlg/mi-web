import type { Metadata } from "next";
import { Toaster } from "sonner";

import "./globals.css";

export const metadata: Metadata = {
  title: "FarmaNova | Farmacia y bienestar",
  description: "Tu espacio de farmacia, cuidado personal y bienestar. Compra de forma sencilla y encuentra lo que necesitas para cuidarte.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        {children}
        <Toaster theme="light" position="bottom-right" richColors />
      </body>
    </html>
  );
}
