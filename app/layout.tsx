import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { siteUrl } from "@/lib/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const description =
  "Citizens Voices International empowers citizens and young people for inclusive governance in Nigeria's Middle Belt.";

// The share image comes from app/opengraph-image.tsx; Next.js adds it automatically.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Citizens Voices International | CVI",
    template: "%s | Citizens Voices International",
  },
  description,
  applicationName: "Citizens Voices International",
  keywords: [
    "Citizens Voices International",
    "CVI",
    "nonprofit",
    "youth empowerment",
    "inclusive governance",
    "civic engagement",
    "Makurdi",
    "Benue State",
    "Nigeria",
    "Middle Belt",
  ],
  openGraph: {
    type: "website",
    siteName: "Citizens Voices International",
    locale: "en_NG",
    title: "Citizens Voices International | CVI",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Citizens Voices International | CVI",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}