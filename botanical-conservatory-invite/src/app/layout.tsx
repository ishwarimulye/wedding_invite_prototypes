import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tara & Raghav • Kalamkari Folk Wedding • Jaipur",
  description:
    "Contemporary Indian Kalamkari & Folk Art Wedding Invitation — Tara Sengupta & Raghav Sharma invite you to Jaipur (22–23 January 2028).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-khadi text-ink selection:bg-vermilion selection:text-khadi">
        {children}
      </body>
    </html>
  );
}
