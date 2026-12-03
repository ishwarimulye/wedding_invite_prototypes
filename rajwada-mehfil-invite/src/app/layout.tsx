import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const devanagari = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Rhea & Veer · A Royal Jodhpur Wedding Invitation",
  description:
    "With the blessings of Rathore & Singhania families, join us 24–26 November 2027 at Umaid Heritage Haveli & Sheesh Mahal, Jodhpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body className="antialiased selection:bg-[#D4AF37]/30 selection:text-[#FFF8EB]">
        {children}
      </body>
    </html>
  );
}
