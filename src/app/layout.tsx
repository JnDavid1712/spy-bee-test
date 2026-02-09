import type { Metadata } from "next";
import "./globals.css";
import { Header } from "../components/layout/Header/Header";
import { Libre_Franklin, Poppins } from "next/font/google"; 

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-libre-franklin",    
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"], 
  variable: "--font-poppins",    
});

export const metadata: Metadata = {
  title: "Spybee Dashboard",
  description: "Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${poppins.className} ${libreFranklin.variable} antialiased root-layout-body`}>
        <Header/>
        {children}
      </body>
    </html>
  );
}