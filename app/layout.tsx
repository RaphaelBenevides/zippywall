import type { Metadata } from "next";
import localFont from "next/font/local";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CookieConsent } from "@/components/layout/CookieConsent";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin-wght-normal.woff2", weight: "300 600", style: "normal" },
    { path: "./fonts/fraunces-latin-wght-italic.woff2", weight: "300 600", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.zippywall.com.br"),
  title: {
    default: "ZippyWall | Papel de Parede Premium para todo o Brasil",
    template: "%s | ZippyWall",
  },
  description:
    "Papéis de parede premium em 3D, mármore, madeira, texturas e coleções exclusivas. Entrega para todo o Brasil e compra 100% protegida via Mercado Livre.",
  keywords: [
    "papel de parede",
    "papel de parede 3d",
    "papel de parede premium",
    "decoração de parede",
    "papel de parede importado",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "ZippyWall",
    title: "ZippyWall | Papel de Parede Premium",
    description:
      "Papéis de parede premium com curadoria exclusiva. Entrega para todo o Brasil.",
    url: "https://www.zippywall.com.br",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZippyWall | Papel de Parede Premium",
    description:
      "Papéis de parede premium com curadoria exclusiva. Entrega para todo o Brasil.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.zippywall.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="font-sans antialiased bg-paper text-ink">
        {children}
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
