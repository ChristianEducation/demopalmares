import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "./globals.css";
import { DemoProvider } from "@/store/demo-store";

export const metadata: Metadata = {
  title: "Plataforma Palmares · Demo",
  description: "Demo referencial para reservas y operación de casinos escolares Palmares.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f2e8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL" data-scroll-behavior="smooth">
      <body>
        <a
          href="#contenido-principal"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-[var(--forest-dark)] px-4 py-3 font-bold text-[var(--paper)] transition-transform focus:translate-y-0"
        >
          Ir al contenido
        </a>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
