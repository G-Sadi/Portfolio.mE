import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import { Providers } from "@/components/Providers";
import { ScrollProgress } from "@/components/ScrollProgress";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = portfolioData.site.url.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolioData.site.name} — ${portfolioData.site.role}`,
    template: `%s | ${portfolioData.site.name}`,
  },
  description: portfolioData.site.description,
  keywords: portfolioData.site.keywords,
  authors: [{ name: portfolioData.site.name, url: siteUrl }],
  creator: portfolioData.site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${portfolioData.site.name} — Software & Systems Portfolio`,
    description: portfolioData.site.description,
    siteName: portfolioData.site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.site.name} — Software & Systems Portfolio`,
    description: portfolioData.site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="relative min-h-full bg-canvas text-foreground antialiased">
        <Providers>
          {/* Ambient dot-grid & faint noise layers */}
          <div
            aria-hidden="true"
            className="bg-dot-grid pointer-events-none fixed inset-0 -z-20"
          />
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none fixed inset-0 -z-20 opacity-[0.025]"
          />

          <ScrollProgress />
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
