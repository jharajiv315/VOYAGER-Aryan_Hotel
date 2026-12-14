import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
} from "next/font/google";
import "@/lib/ui-generation.css";
import "@/lib/text-image-generation.css";
import "lenis/dist/lenis.css";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      className={`${dmSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F4EFE6] text-[#1B1917] font-sans text-[16px] leading-[1.6] selection:bg-[#182922]/15 selection:text-[#182922]">
        {children}
      </body>
    </html>
  );
}
