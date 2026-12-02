import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Tiro_Devanagari_Marathi,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

const devanagari = Tiro_Devanagari_Marathi({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Aarav & Swanandi · 14 February 2027 · Shubh Vivah",
  description:
    "With the blessings of Deshmukh & Kulkarni families, join us for the royal Marathi Hindu wedding of Aarav & Swanandi at Sahyadri Heritage Lawns, Pune.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${devanagari.variable}`}
    >
      <body className="antialiased selection:bg-[#EA580C]/25 selection:text-[#4A241B]">
        {children}
      </body>
    </html>
  );
}
