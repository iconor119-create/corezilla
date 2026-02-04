import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  title: "Corezilla | Shopify Apps That Just Work",
  description: "Powerful, lightweight Shopify apps that help merchants save time, increase sales, and focus on what matters — building their business.",
  keywords: ["Shopify", "Shopify apps", "ecommerce", "Corezilla"],
  authors: [{ name: "Corezilla" }],
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Corezilla | Shopify Apps That Just Work",
    description: "Powerful, lightweight Shopify apps that help merchants save time, increase sales, and focus on what matters.",
    url: "https://corezilla.com",
    siteName: "Corezilla",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Corezilla | Shopify Apps That Just Work",
    description: "Powerful, lightweight Shopify apps that help merchants save time, increase sales, and focus on what matters.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
