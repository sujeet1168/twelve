import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eaeded",
};

export const metadata: Metadata = {
  title: "twel:ve — Interactive 3D Fragrance Storefront",
  description:
    "Architectural extrait de parfum house compounded in small batches. Pour, inspect the sculpted 3D crystal flacon, personalize a monogram, and order via WhatsApp in INR.",
  openGraph: {
    title: "twel:ve — Interactive 3D Fragrance Storefront",
    description:
      "Explore 12 small-batch architectural extrait de parfum editions in interactive 3D and order via WhatsApp.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${cormorantGaramond.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-canvas text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
