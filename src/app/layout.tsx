import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/PageTransition";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RAM Contracting | Formidable Timber Structures",
  description: "High-end construction specializing in Timber Structures, Building, and Walkways in Auckland, New Zealand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen">
        <PageTransition>
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
