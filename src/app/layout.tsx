import type { Metadata } from "next";
import {
  DM_Sans,
  Instrument_Serif,
  Manrope,
} from "next/font/google";
import "@/lib/ui-generation.css";
import "@/lib/text-image-generation.css";
import "lenis/dist/lenis.css";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aryan Hotel — Quiet Architectural Stays",
  description:
    "Sixty-four limestone and smoked-oak rooms at 42 Mercer Avenue. Book direct with morning conservatory dining and thermal baths included.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${manrope.variable} ${dmSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FFFFFF] text-[#111315] font-sans selection:bg-[#111315]/10 selection:text-[#111315]">
        {children}
      </body>
    </html>
  );
}
