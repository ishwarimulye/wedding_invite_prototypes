import type { Metadata } from "next";
import {
  Cinzel_Decorative,
  Cormorant_Garamond,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-crest-google",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display-google",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-editorial-google",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-google",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aarohi & Raghav — Royal Udaipur Wedding Invitation | Aayeji",
  description:
    "Join the Singhania and Rathore families in Udaipur for the royal Hindu wedding celebrations of Aarohi & Raghav, curated by Aayeji.",
  openGraph: {
    title: "Aarohi & Raghav — Royal Palace Wedding | Aayeji",
    description: "19 – 21 February 2027 • City Palace & Lake Pichola, Udaipur",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${playfairDisplay.variable} ${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="antialiased selection:bg-crimson selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
