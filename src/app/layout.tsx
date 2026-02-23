import type { Metadata } from "next";
import { inter, oswald } from "./fonts";
import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";



export const metadata: Metadata = {
  title: "CUG | Complejo Universitario GRIDEHS",
  description: "Incorporado a la UPAV",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${oswald.variable}`}>
      <body className={inter.className}>
        <div className="sticky top-0 z-50">
          <Header />
          <Navbar />
        </div>
        
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
