import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "EJ Collections — Handcrafted Resin, Beaded Bags & Ankara",
  description:
    "EJ Collections — a Ghanaian atelier of handcrafted resin art, beaded bags, Ankara apparel and bespoke pieces. Order directly on WhatsApp.",
  keywords: [
    "EJ Collections",
    "resin crafts",
    "beaded bags",
    "Ankara t-shirts",
    "handmade Ghana",
    "African luxury accessories",
  ],
  openGraph: {
    title: "EJ Collections",
    description:
      "Handcrafted resin art, beaded bags & Ankara apparel. Made by hand in Ghana.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
