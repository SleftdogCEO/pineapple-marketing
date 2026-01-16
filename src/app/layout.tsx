import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pineapple | Fill Your Bar on Slow Nights",
  description: "Turn quiet Monday-Wednesday nights into buzzing networking events. Pineapple brings professionals to your bar for casual connections.",
  keywords: ["bar marketing", "networking events", "happy hour", "bar promotion", "weeknight events"],
  openGraph: {
    title: "Pineapple | Fill Your Bar on Slow Nights",
    description: "Turn quiet Monday-Wednesday nights into buzzing networking events.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
