import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diganta.mysoftheaven.com"),
  title: "Diganta AI - AI Products and Solutions by Mysoft Heaven",
  description:
    "Discover Diganta AI by Mysoft Heaven (BD) Ltd. Explore AI products like Progga AI, Zentix, and DocNexa built around real business workflows.",
  keywords: [
    "Diganta AI",
    "Mysoft Heaven",
    "enterprise AI solutions",
    "AI platform Bangladesh",
    "Progga AI",
    "Zentix",
    "DocNexa",
    "AI strategy consulting",
  ],
  openGraph: {
    title: "Diganta AI - AI Products and Solutions by Mysoft Heaven",
    description:
      "Explore AI products like Progga AI, Zentix, and DocNexa built around real business workflows.",
    type: "website",
    images: ["/og-image.png"], // Make sure to add an og-image.png to your /public folder
  },
  icons: {
    icon: "https://res.cloudinary.com/dtppvn1sq/image/upload/v1786593118/Diganta_Logo_Favicon_wc2qjf.png",
    apple:
      "https://res.cloudinary.com/dtppvn1sq/image/upload/v1786593118/Diganta_Logo_Favicon_wc2qjf.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`light ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
