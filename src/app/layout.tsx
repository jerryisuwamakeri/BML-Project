import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BML Solution | Premium Aircraft & Automobile Detailing — Abuja",
  description:
    "BML Solution offers world-class aircraft and automobile detailing services at FAAN Mechanical Workshop Yard, Nnamdi Azikwe International Airport, Abuja, Nigeria.",
  keywords: ["aircraft detailing", "automobile detailing", "car detailing Abuja", "aviation detailing Nigeria", "BML Solution"],
  openGraph: {
    title: "BML Solution | Premium Detailing",
    description: "World-class aircraft & automobile detailing. FAAN Mechanical Workshop Yard, Abuja.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
