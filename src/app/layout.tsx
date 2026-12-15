import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARYAN HOTEL — Mumbai",
  description:
    "Quiet architectural heritage stays overlooking the Arabian Sea in South Mumbai. Carved basalt and sandstone pavilions, private dining, and thermal baths.",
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
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F9F7F3] text-[#1A1918] font-sans text-[15px] sm:text-[16px] leading-[1.65] selection:bg-[#1A1918]/10 selection:text-[#1A1918]">
        {children}
      </body>
    </html>
  );
}
