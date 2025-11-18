import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Special_Elite,
  Unbounded,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const specialElite = Special_Elite({
  variable: "--font-special-elite",
  weight: "400",
  subsets: ["latin"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Searching for Rodríguez | A Tribute",
  description:
    "An immersive tribute to the global search for the musician known as Rodríguez and the community that brought his story to light.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${specialElite.variable} ${unbounded.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
