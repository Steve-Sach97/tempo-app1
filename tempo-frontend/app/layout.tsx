import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { C } from "@/lib/tokens";

// ui-ux-pro-max: Web3/DeFi/Payments typography stack
// Space Grotesk — headings (premium, geometric, fintech feel)
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-syne",   // keep same CSS var so all components work unchanged
  display: "swap",
});

// Inter — body text (single-family precision system for dashboards)
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans", // keep same CSS var
  display: "swap",
});

// JetBrains Mono — data, numbers, badges, handles (technical accuracy)
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono", // keep same CSS var
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tempo — Brand Dashboard",
  description: "The financial operating system for the creator economy",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        style={{
          background: C.bg,
          color: C.white,
          fontFamily: "var(--font-dm-sans)",
          margin: 0,
          padding: 0,
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  );
}
