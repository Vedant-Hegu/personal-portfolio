import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { canonicalUrl, siteBaseUrl } from "@/lib/site-metadata";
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
  metadataBase: siteBaseUrl,
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Vedant Hegu | Hardware, Software & Intelligent Systems",
    template: "%s | Vedant Hegu",
  },
  description:
    "Portfolio of Vedant Hegu, an Electronics and Telecommunication engineering student exploring digital design, embedded systems, software, and intelligent systems.",
  alternates: {
    canonical: canonicalUrl("/"),
  },
  openGraph: {
    type: "website",
    siteName: "Vedant Hegu Portfolio",
    title: "Vedant Hegu | Hardware, Software & Intelligent Systems",
    description:
      "Selected engineering projects across digital design, embedded systems, software, and intelligent systems.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Vedant Hegu | Hardware, Software & Intelligent Systems",
    description:
      "Selected engineering projects across digital design, embedded systems, software, and intelligent systems.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
