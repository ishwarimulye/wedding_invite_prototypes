import type { Metadata } from "next";
import {
  Abril_Fatface,
  Lora,
  Space_Mono,
} from "next/font/google";
import "./globals.css";

const abril = Abril_Fatface({
  variable: "--font-abril",
  subsets: ["latin"],
  weight: ["400"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Mohabbat Express • Naina & Aditya • Train No. 1402-SHADI",
  description:
    "Starring Naina Kapoor & Aditya Khurana — All aboard the Mohabbat Express from Mumbai to Udaipur Palace Junction (18–19 Dec 2027).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${abril.variable} ${lora.variable} ${spaceMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-cinema-cream text-reel-ink selection:bg-poster-red selection:text-cinema-cream">
        {children}
      </body>
    </html>
  );
}
