import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LexPilot — Contracts and compliance, in plain English.",
  description:
    "LexPilot is an AI compliance and contract-review assistant for small businesses that can't afford full-time legal counsel. Upload a contract, get plain-English risk flags, and never miss a regulatory deadline again.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-paper text-ink">
        <Header />
        <main className="pt-[76px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
