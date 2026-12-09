import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./splash.css";
import LoadingAnimation from "@/components/LoadingAnimation";
import { introBootScript } from "@/lib/intro";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Harding Labs | AI consulting and custom AI agents";
const description =
  "Harding Labs builds custom AI agents that take repetitive work off your team. Enter your website for a blueprint of what we would build, then book a free 15-minute assessment. Two of our own AI products are live with paying users.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hardinglabs.io"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Harding Labs",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${instrumentSerif.variable} antialiased`}
      >
        <LoadingAnimation />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
