import type { Metadata } from "next";
import {
  Outfit,
  Playfair_Display,
  Tiro_Devanagari_Marathi,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const tiroMarathi = Tiro_Devanagari_Marathi({
  variable: "--font-tiro-marathi",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Saee & Atharva • शुभमंगल सोहळा • Mulshi, Pune",
  description:
    "Sasneh Nimantran — Saee Deshpande & Atharva Kulkarni invite you to celebrate their traditional Marathi Lagna Sohala in Mulshi, Pune (11–12 Dec 2027).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${tiroMarathi.variable} ${outfit.variable} antialiased`}
    >
      <body className="min-h-screen bg-honey-ivory text-espresso-ink selection:bg-rani-magenta selection:text-honey-ivory">
        {children}
      </body>
    </html>
  );
}
