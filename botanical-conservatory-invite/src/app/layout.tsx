import type { Metadata } from "next";
import { Caveat, Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Saanj & Devansh • Wedding Weekend in Alibaug",
  description:
    "Join Saanj Verma & Devansh Rao by the sea at The Banyan Glasshouse, Alibaug, Maharashtra (22–23 January 2028).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${caveat.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen bg-porcelain text-moss-ink selection:bg-cedar selection:text-porcelain">
        {children}
      </body>
    </html>
  );
}
