import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aakar-studio-3d.vercel.app"),
  title: "Aakar Studio — Digital Flagships Built to Walk Into",
  description:
    "Custom, mobile-first websites, interactive 3D scroll experiences, and full-stack web apps for businesses and brands.",
  openGraph: {
    title: "Aakar Studio — Digital Flagships Built to Walk Into",
    description:
      "Custom, mobile-first websites, interactive 3D scroll experiences, and full-stack web apps for businesses and brands.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aakar Studio — Custom Web & 3D Design Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aakar Studio — Digital Flagships Built to Walk Into",
    description:
      "Custom, mobile-first websites, interactive 3D scroll experiences, and full-stack web apps for businesses and brands.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-[family-name:var(--font-sans)] antialiased">
        {children}
      </body>
    </html>
  );
}
