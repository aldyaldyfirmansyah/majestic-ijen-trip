import type { Metadata } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/data";
import { GTM_ID } from "@/lib/analytics";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Majestic Ijen Trip – Tour & Travel, Sewa Mobil Motor Terpercaya",
    template: "%s | Majestic Ijen Trip",
  },
  description:
    "Tour & travel resmi & sewa mobil motor terpercaya di Banyuwangi. Paket Kawah Ijen, Baluran, De Djawatan, Pulau Merah. Antar-jemput 24 jam.",
  keywords: [
    "tour travel banyuwangi",
    "sewa mobil banyuwangi",
    "rental motor banyuwangi",
    "paket wisata kawah ijen",
    "kawah ijen blue fire tour",
    "sewa hiace banyuwangi",
    "open trip banyuwangi",
    "baluran safari tour",
    "majestic ijen trip",
    "wisata banyuwangi murah",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Majestic Ijen Trip – Tour & Travel, Sewa Mobil Motor Terpercaya",
    description:
      "Paket wisata Kawah Ijen Blue Fire, Safari Baluran, De Djawatan & sewa mobil motor terpercaya di Banyuwangi. Armada baru, driver berlisensi, harga transparan.",
    images: [
      {
        url: "/images/hero_bg.jpg",
        width: 1200,
        height: 630,
        alt: "Majestic Ijen Trip – Tour & Travel Terpercaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Majestic Ijen Trip – Tour & Travel Terpercaya",
    description: "Paket wisata Kawah Ijen, Safari Baluran & sewa kendaraan di Banyuwangi.",
    images: ["/images/hero_bg.jpg"],
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      id: SITE_URL,
      en: `${SITE_URL}/en`,
      "x-default": SITE_URL,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristAgency",
  name: SITE_NAME,
  alternateName: "IndoTrans Wisata (Open Trip & Private Trip Banyuwangi)",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  telephone: "+62-851-4379-9798",
  email: "majesticijentrip@gmail.com",
  sameAs: [
    "https://maps.app.goo.gl/C1eoJE9TzJYoHJVU6",
    "https://www.instagram.com/adiajayatour/",
    "https://www.tiktok.com/@adiajayatour",
  ],
  hasMap: "https://maps.app.goo.gl/C1eoJE9TzJYoHJVU6",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Kapten Sarpan No. 27",
    addressLocality: "Banyuwangi",
    addressRegion: "Jawa Timur",
    postalCode: "68422",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -8.2386073,
    longitude: 114.3585051,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "Rp 250.000 – Rp 1.800.000",
  description:
    "Tour & Travel resmi dan sewa mobil motor terpercaya di Banyuwangi. Spesialis paket wisata Kawah Ijen Blue Fire, Safari Baluran, De Djawatan & Pulau Merah.",
  areaServed: "Banyuwangi, Jawa Timur, Indonesia",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Paket Wisata & Sewa Kendaraan Banyuwangi",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = (await headers()).get("x-locale") === "en" ? "en" : "id";

  return (
    <html lang={locale} className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#f5f6f8] text-[#17202c] antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
