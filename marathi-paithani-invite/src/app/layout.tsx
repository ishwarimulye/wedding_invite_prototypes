import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
  Sacramento,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sacramento = Sacramento({
  variable: "--font-sacramento",
  subsets: ["latin"],
  weight: ["400"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const devanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Saee & Atharva • शुभमंगल निमंत्रण • Mulshi Heritage Wada, Pune",
  description:
    "Sasneh Nimantran — Saee Deshpande & Atharva Kulkarni warmly invite you to celebrate their traditional Marathi Lagna Sohala in Mulshi, Pune (11–12 Dec 2027).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sacramento.variable} ${jakarta.variable} ${devanagari.variable} antialiased`}
    >
      <body className="min-h-screen bg-halad-cream text-wada-ink selection:bg-kunkum selection:text-halad-cream">
        {children}
      </body>
    </html>
  );
}
