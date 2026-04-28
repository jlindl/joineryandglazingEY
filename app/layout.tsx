import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Joinery and Glazing Services East Yorkshire | Hull-based Craftsman",
  description:
    "30+ years of hand-finished joinery and glazing work across East Yorkshire. Sash window restoration, bespoke timber, glass replacement and more — by one tradesman who answers his own phone.",
  openGraph: {
    title: "Joinery and Glazing Services East Yorkshire",
    description:
      "Three decades of hand-finished work across East Yorkshire. Sash windows, bespoke timber, glass replacement.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joinery and Glazing Services East Yorkshire",
    description:
      "Three decades of hand-finished work across East Yorkshire. Sash windows, bespoke timber, glass replacement.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Joinery and Glazing Services East Yorkshire",
  description:
    "Owner-operated joinery and glazing service with 30+ years of experience. Sash window restoration, bespoke timber joinery, glass replacement and more.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hull",
    addressRegion: "East Yorkshire",
    addressCountry: "GB",
  },
  areaServed: [
    "Hull",
    "Beverley",
    "Cottingham",
    "Hessle",
    "Brough",
    "Driffield",
    "Bridlington",
    "Hornsea",
    "Withernsea",
    "East Yorkshire",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Joinery and Glazing Services",
    itemListElement: [
      "Sash window restoration",
      "Bespoke timber joinery",
      "Casement windows",
      "Double-glazed unit replacement",
      "Glass replacement",
      "Door hanging and repairs",
      "Period and conservation work",
      "Second-fix carpentry",
      "Emergency boarding and repairs",
    ],
  },
  priceRange: "££",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
