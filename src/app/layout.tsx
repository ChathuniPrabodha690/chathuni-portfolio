import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chathuni Prabodha — Tech Mind. Creative Eye. Leader's Heart.",
    template: "%s | Chathuni Prabodha",
  },
  description:
    "Portfolio of Chathuni Prabodha — Information Systems (Hons) graduate, Digital Marketing Executive & IT Support at Deep Tec Engineering, and former AIESEC VP Finance & Legal.",
  keywords: [
    "Chathuni Prabodha",
    "Digital Marketing Executive Sri Lanka",
    "Information Systems Portfolio",
    "Deep Tec Engineering",
    "AIESEC Rajarata",
    "React PHP MySQL HRIS",
  ],
  authors: [{ name: "Chathuni Prabodha", url: siteUrl }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Chathuni Prabodha",
    title: "Chathuni Prabodha — Tech Mind. Creative Eye. Leader's Heart.",
    description:
      "Bridging Business, Technology, and People across Information Systems, Digital Marketing, and Leadership.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chathuni Prabodha — Tech Mind. Creative Eye. Leader's Heart.",
    description:
      "Information Systems graduate, Digital Marketing Executive, and AIESEC Finance Leader.",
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
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen font-sans antialiased bg-[#0a0d14] text-slate-900 overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}