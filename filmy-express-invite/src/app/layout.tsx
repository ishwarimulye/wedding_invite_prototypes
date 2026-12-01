import type { Metadata } from "next";
import {
  Abril_Fatface,
  Plus_Jakarta_Sans,
  Space_Mono,
  Syne,
} from "next/font/google";
import "./globals.css";

const abril = Abril_Fatface({
  variable: "--font-abril",
  subsets: ["latin"],
  weight: ["400"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${abril.variable} ${syne.variable} ${spaceMono.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-cinema-cream text-reel-ink selection:bg-poster-red selection:text-cinema-cream">
        {children}
      </body>
    </html>
  );
}
