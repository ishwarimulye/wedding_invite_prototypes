import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Manrope,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-royal",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Nandini & Agastya · Royal Palace Wedding · 21–23 Feb 2027, Varanasi",
  description:
    "With the blessings of the Upadhyay & Mishra families, join the royal Hindu wedding celebrations of Nandini & Agastya at BrijRama Palace & Darbhanga Ghat, Varanasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${manrope.variable} ${devanagari.variable}`}
    >
      <body className="antialiased selection:bg-[#C59B4E]/30 selection:text-[#F6F0E4]">
        {children}
      </body>
    </html>
  );
}
