import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins"
});

const montserrat = Montserrat({ 
  subsets: ["latin"], 
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat"
});

export const metadata: Metadata = {
  title: "Karya Muda Aluminium | Solusi Aluminium Modern",
  description: "Melayani pembuatan dan pemasangan berbagai produk aluminium berkualitas dengan desain modern, pengerjaan presisi, dan harga kompetitif di Bombana.",
  keywords: "Aluminium Bombana, Lemari Aluminium, Kitchen Set Aluminium, Kusen Aluminium",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${poppins.variable} ${montserrat.variable} font-sans bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
