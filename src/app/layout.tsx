import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Karang Taruna SEMAR — Kelurahan Mangunsari Asri",
    template: "%s | Karang Taruna SEMAR",
  },
  description:
    "Website Resmi Karang Taruna SEMAR Kelurahan Mangunsari Asri. Luhur Budaya, Tumbuh Bersama, Mengabdi untuk Sesama.",
  keywords: [
    "Karang Taruna SEMAR",
    "Mangunsari Asri",
    "Pemuda Jawa",
    "Organisasi Kepemudaan",
    "Budaya Jawa",
    "Pengabdian Masyarakat",
  ],
  openGraph: {
    title: "Karang Taruna SEMAR — Kelurahan Mangunsari Asri",
    description:
      "Luhur Budaya, Tumbuh Bersama, Mengabdi untuk Sesama. Wadah pemuda Kelurahan Mangunsari Asri.",
    locale: "id_ID",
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
      lang="id"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen bg-parchment text-charcoal font-sans selection:bg-gold/30 selection:text-deep-forest">
        {children}
      </body>
    </html>
  );
}
