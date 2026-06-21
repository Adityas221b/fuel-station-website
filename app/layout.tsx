import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Shiv Shambu Filling Station — Rohtak",
  description:
    "Premium Indian Oil petrol pump in Rohtak offering diesel supply, EV charging, nitrogen air, washrooms, waiting area, and highway convenience.",
  metadataBase: new URL("https://shiv-shambu-filling-station.local")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-midnight text-white antialiased">
        <div className="min-h-screen bg-hero">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}