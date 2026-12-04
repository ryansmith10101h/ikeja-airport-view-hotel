import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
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
  title: {
    default: "Ikeja Airport View Apartment Hotel | Comfortable Stay in Ikeja, Lagos",
    template: "%s | Ikeja Airport View Apartment Hotel",
  },
  description:
    "Comfortable accommodation with the convenience of Ikeja and airport access. Located at 6 Olaide Tomori Street, Off Medical Road, Ikeja, Lagos. Serviced apartments, 24-hour power supply, free Wi-Fi, and dining.",
  keywords: [
    "Ikeja Airport View Apartment Hotel",
    "Hotels in Ikeja Lagos",
    "Serviced apartments Ikeja",
    "Hotels near Lagos Airport",
    "Hotels off Medical Road Ikeja",
    "Accommodation near MMIA Lagos",
    "Short let apartment Ikeja",
    "Transit hotel Ikeja",
  ],
  authors: [{ name: "Ikeja Airport View Apartment Hotel Ltd" }],
  creator: "Ikeja Airport View Apartment Hotel",
  publisher: "Ikeja Airport View Apartment Hotel",
  openGraph: {
    type: "website",
    locale: "en_NG",
    title: "Ikeja Airport View Apartment Hotel | Ikeja, Lagos",
    description:
      "Comfortable accommodation with the convenience of Ikeja and airport access. 24-hour power supply, serviced apartments, and warm Nigerian hospitality.",
    siteName: "Ikeja Airport View Apartment Hotel",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Ikeja Airport View Apartment Hotel Lagos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ikeja Airport View Apartment Hotel | Lagos, Nigeria",
    description: "Comfortable accommodation with the convenience of Ikeja and airport access.",
    images: ["https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"],
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_INFO.name,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    description: HOTEL_INFO.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "6 Olaide Tomori Street, Off Medical Road",
      addressLocality: "Ikeja",
      addressRegion: "Lagos State",
      postalCode: "101233",
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: HOTEL_INFO.coordinates.lat,
      longitude: HOTEL_INFO.coordinates.lng,
    },
    telephone: HOTEL_INFO.phone,
    priceRange: "₦55,000 - ₦140,000",
    checkinTime: "14:00",
    checkoutTime: "12:00",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "24/7 Uninterrupted Power", value: true },
      { "@type": "LocationFeatureSpecification", name: "High Speed Fibre WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Serviced Apartments with Kitchenette", value: true },
      { "@type": "LocationFeatureSpecification", name: "Airport Proximity", value: true },
    ],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-[#0b0e14] text-stone-100">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-grow pb-16 lg:pb-0">{children}</main>
          <Footer />
          <StickyMobileCTA />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
