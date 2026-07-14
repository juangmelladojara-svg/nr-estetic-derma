import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "NR Estetic Derma — Dermatología y estética en Temuco",
  description: "Cuidamos tu piel, mejoramos tu bienestar. Masoterapia, depilación láser, presoterapia, limpieza facial y rehabilitación en Temuco.",
  robots: { index: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${jakarta.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="noise min-h-full">{children}</body>
    </html>
  );
}
