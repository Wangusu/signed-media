import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Montserrat } from "next/font/google"; // Import the font
import "./globals.css";
import SiteShell from "../components/site-shell";

// Configure Montserrat
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "SIGNED MEDIA | Stories That Move Culture",
  description:
    "SIGNED MEDIA is a Hamburg-based film and television production company specialising in music, pop culture, society, documentaries and international storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}