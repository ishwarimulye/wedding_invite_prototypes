import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Rozha_One,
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

const rozha = Rozha_One({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-hindi",
});

export const metadata: Metadata = {
  title: "Vaidehi & Arjun · Swarnim Vivah Invitation",
  description:
    "With the blessings of Smt. Rekha & Shri Rajeshwar Sharma and Smt. Sunanda & Shri Harshvardhan Malhotra, join our royal Hindu wedding celebrations 27–29 November 2027 at Samode Palace & Baghs, Jaipur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${jakarta.variable} ${rozha.variable}`}
    >
      <body className="antialiased selection:bg-[#F29F05]/30 selection:text-[#2B0812]">
        {children}
      </body>
    </html>
  );
}
