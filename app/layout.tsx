import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nebl.chat"),
  title: {
    template: "%s / Nebl - Encrypted. Anonymous. Untraceable.",
    absolute: "Nebl – Encrypted. Anonymous. Untraceable.",
  },
  description:
    "Nebl is a minimal, fog-like messaging platform built for anonymity and end-to-end encryption. No identities, no tracking, no data trails just secure, ephemeral communication.",
  icons: [{ rel: "icon", url: "/icon.png" }],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: new URL("https://nebl.chat"),
    siteName: "Nebl",
    title: "Nebl – Encrypted. Anonymous. Untraceable.",
    description:
      "A lightweight, fog-layer encrypted chat app designed for anonymity. Nebl hides metadata, protects identity and keeps conversations ephemeral by default.",
    images: [
      {
        url: "/og_image.png",
        alt: "Nebl – Anonymous Encrypted Messaging",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
