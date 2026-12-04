import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Instrument_Serif,
  DM_Sans,
  Eczar,
} from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const eczar = Eczar({
  subsets: ["devanagari", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Nandini & Agastya · Kashi Patrika · 21–23 Feb 2027, Varanasi",
  description:
    "With the blessings of the Upadhyay & Mishra families, join the sacred Hindu wedding celebrations of Nandini & Agastya at BrijRama Palace & Darbhanga Ghat, Varanasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${instrument.variable} ${dmSans.variable} ${eczar.variable}`}
    >
      <body className="antialiased selection:bg-[#D4A359]/30 selection:text-[#0B2E36]">
        {children}
      </body>
    </html>
  );
}
