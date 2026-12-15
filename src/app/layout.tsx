import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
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
      data-theme="dark"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#111111] text-[#F2EFE9] font-sans text-[15px] sm:text-[16px] leading-[1.65] selection:bg-[#F2EFE9]/15 selection:text-[#F2EFE9]">
        {children}
      </body>
    </html>
  );
}
