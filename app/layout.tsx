import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ 
  subsets: ["latin"],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz']
});

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap'
});

export const metadata: Metadata = {
  title: "Baskim | African Restaurant & Premium Lounge in Johannesburg",
  description: "Experience authentic African cuisine and vibrant nightlife at Baskim Restaurant and Lounge in the heart of Jozi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${fraunces.variable} ${outfit.variable} font-body antialiased bg-cream text-charcoal selection:bg-terracotta selection:text-cream`}>
        {children}
      </body>
    </html>
  );
}
