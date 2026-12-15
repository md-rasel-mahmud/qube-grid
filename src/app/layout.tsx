import type { Metadata } from "next";
import {
  Inter,
  Playfair_Display,
  DM_Sans,
  Space_Grotesk,
  Lora,
  Outfit,
} from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Loaded strictly for the storefront preview's customizable font selector
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "QubeGrid — Storefront Theme Customizer",
  description:
    "Interactive e-commerce theme customization studio with live desktop & mobile preview, dynamic CSS variables, and section ordering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${dmSans.variable} ${spaceGrotesk.variable} ${lora.variable} ${outfit.variable}`}
    >
      <body className="overflow-hidden antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
