import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { HOTEL_INFO } from "@/lib/data/hotel-data";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ikejaairportview.com"),
  title: {
    default: "Ikeja Airport View Hotel & Suites | Luxury Hotel 3 Mins from Lagos MMIA",
    template: "%s | Ikeja Airport View Hotel & Suites",
  },
  description:
    "Luxury hotel & transit suites located 3 minutes from Murtala Muhammed Airport (MMIA/MMA2) in Ikeja, Lagos. Soundproof rooms, 24/7 uninterrupted power, complimentary chauffeur airport shuttle, and rooftop runway dining.",
  keywords: [
    "Ikeja Airport View",
    "Hotels near MMIA Lagos",
    "Transit hotel Lagos airport",
    "Hotels in Ikeja GRA",
    "Lagos airport luxury hotel",
    "Soundproof hotel rooms Lagos",
    "Hotel with 24/7 power Ikeja",
    "MMA2 domestic airport hotel",
    "Airport chauffeur shuttle Lagos",
    "Rooftop restaurant Ikeja airport",
  ],
  authors: [{ name: "Ikeja Airport View Hospitality Ltd" }],
  creator: "Ikeja Airport View",
  publisher: "Ikeja Airport View",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://ikejaairportview.com",
    title: "Ikeja Airport View Hotel & Suites | 3 Mins from Lagos Airport",
    description:
      "Soundproof luxury rooms, 24/7 uninterrupted power, complimentary airport shuttle, and panoramic runway dining in Ikeja, Lagos.",
    siteName: "Ikeja Airport View Hotel & Suites",
    images: [
      {
        url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Ikeja Airport View Hotel & Suites Lagos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ikeja Airport View Hotel & Suites | Lagos Airport Hotel",
    description: "Luxury transit suites & 24/7 power 3 minutes from Lagos MMIA Airport.",
    images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"],
  },
  alternates: {
    canonical: "https://ikejaairportview.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org Structured Data for LocalBusiness & Hotel
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_INFO.name,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    description: HOTEL_INFO.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 12, Airport Commercial Zone, Along Airport Road",
      addressLocality: "Ikeja GRA",
      addressRegion: "Lagos State",
      postalCode: "100001",
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: HOTEL_INFO.coordinates.lat,
      longitude: HOTEL_INFO.coordinates.lng,
    },
    url: "https://ikejaairportview.com",
    telephone: HOTEL_INFO.phone,
    priceRange: "₦65,000 - ₦240,000",
    checkinTime: "14:00",
    checkoutTime: "12:00",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Airport Shuttle", value: true },
      { "@type": "LocationFeatureSpecification", name: "24/7 Uninterrupted Power", value: true },
      { "@type": "LocationFeatureSpecification", name: "High Speed WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Soundproof Acoustic Glass", value: true },
      { "@type": "LocationFeatureSpecification", name: "Rooftop Restaurant", value: true },
    ],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-navy-950 text-stone-100">
        <Navbar />
        <main className="flex-grow pb-16 lg:pb-0">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
