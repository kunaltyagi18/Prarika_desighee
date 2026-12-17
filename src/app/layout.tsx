import type { Metadata } from "next";
import localFont from "next/font/local";
import { brandIntroBootstrap } from "./config/brand-intro";
import { siteConfig } from "./config/site";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/DM-Sans-Variable.ttf",
  weight: "100 1000",
  variable: "--font-body",
  display: "swap",
});

const brandName = `${siteConfig.brand} Desi Ghee`;
const title = `${brandName} — Pure Tradition. Golden Goodness.`;
const description = "Traditionally crafted Bilona ghee, made slowly for the moments that matter.";
const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  applicationName: brandName,
  openGraph: { title, description, siteName: brandName, locale: "en_IN", type: "website" },
  twitter: { title, description, card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" href={siteConfig.wordmark} as="image" />
        <script dangerouslySetInnerHTML={{ __html: brandIntroBootstrap }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
