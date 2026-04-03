import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://premiuminsaat.com'),
  title: "Premium İnşaat | Lüks Konut ve Ticari Projeler",
  description: "1995'ten beri premium inşaat projeleri. Konut, ticari yapı, tadilat ve mimari tasarım hizmetleri. İstanbul'da kaliteli inşaat çözümleri.",
  keywords: ["inşaat", "lüks konut", "villa", "ticari inşaat", "tadilat", "mimari tasarım", "İstanbul inşaat firması", "premium inşaat"],
  authors: [{ name: "Premium İnşaat" }],
  openGraph: {
    title: "Premium İnşaat | Lüks Konut ve Ticari Projeler",
    description: "1995'ten beri premium inşaat projeleri. Hayalinizdeki projeyi gerçeğe dönüştürüyoruz.",
    url: "https://premiuminsaat.com",
    siteName: "Premium İnşaat",
    type: "website",
    images: [
      {
        url: "/images/projects/hero-drone.png",
        width: 1440,
        height: 800,
        alt: "Premium İnşaat Proje"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium İnşaat | Lüks Konut ve Ticari Projeler",
    description: "1995'ten beri premium inşaat projeleri. Hayalinizdaki projeyi gerçeğe dönüştürüyoruz.",
    images: ["/images/projects/hero-drone.png"]
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
