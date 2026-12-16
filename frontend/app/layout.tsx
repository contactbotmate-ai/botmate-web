import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "BOTMATE | Premium AI Agency | Digital Marketing & Automation",
  description: "Accelerate your business with BotMate, a premium AI-driven digital marketing agency. We specialize in SEO, social media management, and custom AI automation solutions.",
  keywords: ["AI Agency", "Digital Marketing", "SEO", "Social Media Management", "Business Automation", "BotMate"],
  authors: [{ name: "BotMate Team" }],
  robots: "index, follow",
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.botmate.co.in",
    title: "BOTMATE | Premium AI Agency",
    description: "AI-driven growth strategies for the future of business.",
    siteName: "BotMate",
    images: [
      {
        url: "https://res.cloudinary.com/dh6ibke5w/image/upload/v1777274515/hero-poster_p8qcmr.png",
        width: 1200,
        height: 630,
        alt: "BotMate - Premium AI Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BOTMATE | Premium AI Agency",
    description: "AI-driven growth strategies for the future of business.",
    images: ["https://res.cloudinary.com/dh6ibke5w/image/upload/v1777274515/hero-poster_p8qcmr.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

import ClientPopups from "@/components/ClientPopups";
import { GetStartedProvider } from "@/context/GetStartedContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[#060a0f]">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link
          rel="preload"
          as="image"
          href="https://res.cloudinary.com/dh6ibke5w/image/upload/q_auto,f_auto,w_800/v1777274515/hero-poster_p8qcmr.png"
          fetchPriority="high"
        />
      </head>
      <body className={`antialiased bg-[#060a0f] text-white`}>
        <GetStartedProvider>
          <ClientPopups />
          <Navbar />
          {children}
        </GetStartedProvider>
      </body>
    </html>
  );
}

