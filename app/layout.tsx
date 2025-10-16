import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Composition Pattern Starter (Fernando Rojo Talk Based)",
    template: "%s | Composition Pattern Starter",
  },
  description:
    "Learn React composition patterns based on Fernando Rojo's talk. Build flexible, composable components using the LEGO blocks philosophy. Next.js 15 + React 19 + TypeScript.",
  keywords: [
    "React composition pattern",
    "Fernando Rojo",
    "Next.js starter",
    "LEGO blocks pattern",
    "React components",
    "TypeScript",
    "shadcn/ui",
  ],
  authors: [{ name: "francostan", url: "https://github.com/francostan" }],
  creator: "francostan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://composition-pattern-starter.vercel.app",
    title: "Composition Pattern Starter (Fernando Rojo Talk Based)",
    description:
      "Learn React composition patterns through interactive examples. Build flexible, composable components.",
    siteName: "Composition Pattern Starter",
  },
  twitter: {
    card: "summary_large_image",
    title: "Composition Pattern Starter (Fernando Rojo Talk Based)",
    description:
      "Learn React composition patterns through interactive examples",
  },
  metadataBase: new URL("https://composition-pattern-starter.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
