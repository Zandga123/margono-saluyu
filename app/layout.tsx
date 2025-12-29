import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // <--- INI "NYAWA" NYA! JANGAN SAMPAI HILANG

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Margono Saluyu | Property & Furniture",
  description: "Developer Perumahan & Mebel Jati Klaten",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}