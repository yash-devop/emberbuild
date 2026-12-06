import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { site, socialPreview } from "@/constants/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "EmberBuild - Web Design & Development Studio in Navi Mumbai",
  description:
    "EmberBuild designs modern, high-performing websites for growing businesses in Navi Mumbai and across India. Build a stronger online presence.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/images/favicons/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/images/favicons/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    title: socialPreview.title,
    description: socialPreview.description,
    images: [socialPreview.image],
  },
  twitter: {
    card: "summary_large_image",
    title: socialPreview.title,
    description: socialPreview.description,
    images: [
      {
        url: socialPreview.image.url,
        alt: socialPreview.image.alt,
      },
    ],
  },
  verification: {
    other: {
      "msvalidate.01": "5501518F83AB8C0ABF1DF0F90A4A8E2F",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
        <WhatsAppButton />
      </body>
    </html>
  );
}
