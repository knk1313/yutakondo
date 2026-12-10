import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SmoothScroll } from "@/components/SmoothScroll";
import { profile } from "@/data/profile";
import "lenis/dist/lenis.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteTitle = `${profile.name.ja}（${profile.name.en}） - Portfolio`;
const siteDescription = profile.bio || `${profile.name.ja} のポートフォリオサイト`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "profile",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        {children}
        <RevealOnScroll />
        <SmoothScroll />
      </body>
    </html>
  );
}
