import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getLocale } from "next-intl/server";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ivan Zayko | Frontend Developer",
  description: "Frontend developer in Telemark, Norway, building fast websites with React, Next.js and TypeScript.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Set by next-intl from the URL, so the server sends the right language
  const locale = await getLocale();

  return (
    <html lang={locale === "no" ? "nb" : locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

