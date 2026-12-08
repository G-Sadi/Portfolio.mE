import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Pixelify_Sans } from "next/font/google";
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

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = portfolioData.site.url.replace(/\/$/, "");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: `${basePath}/icon.svg`,
    shortcut: `${basePath}/icon.svg`,
    apple: `${basePath}/icon.svg`,
  },
  title: {
    default: `${portfolioData.site.name} | ${portfolioData.site.role}`,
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
    title: `${portfolioData.site.name} | Software & Systems Developer`,
    description: portfolioData.site.description,
    siteName: portfolioData.site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.site.name} | Software & Systems Developer`,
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
      className={`${geistSans.variable} ${jetbrainsMono.variable} ${pixelifySans.variable} h-full`}
    >
      <body className="relative min-h-full bg-canvas text-foreground antialiased">
        <Providers>
          <ScrollProgress />
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
