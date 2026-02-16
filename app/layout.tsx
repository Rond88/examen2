import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mi Tienda",
  description: "Examen Desarrollo Web",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
        
        {/* 👇 2. AÑADE ESTO AL FINAL DEL BODY */}
        <Toaster richColors position="top-center" />
        
      </body>
    </html>
  );
}