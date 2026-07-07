import type { Metadata } from "next";
import { Playfair_Display, Manrope, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sangam Residency | Premium Lodge in Sagara, Karnataka",
  description:
    "Sangam Residency — A Peaceful Stay for Families and Travellers. Affordable premium rooms, suites & dormitory in Sagara on Bangalore-Honnavar Highway. AC rooms from ₹2,000, Non-AC from ₹1,200. 24/7 check-in, free WiFi, parking & hot water.",
  keywords: [
    "Sangam Residency",
    "hotel in Sagara",
    "lodge Sagara Karnataka",
    "Bangalore Honnavar highway hotel",
    "budget hotel Sagara",
    "premium lodge Karnataka",
    "family hotel Sagara",
    "AC rooms Sagara",
    "dormitory Sagara",
    "suite Sagara",
  ],
  openGraph: {
    title: "Sangam Residency | Premium Lodge in Sagara",
    description:
      "A Peaceful Stay for Families and Travellers. Premium rooms, suites, and dormitory in Sagara, Karnataka.",
    type: "website",
    locale: "en_IN",
    siteName: "Sangam Residency",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sangam Residency | Premium Lodge in Sagara",
    description:
      "A Peaceful Stay for Families and Travellers. Premium rooms from ₹1,200.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "google-site-verification": "",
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
      className={`${playfair.variable} ${manrope.variable} ${poppins.variable}`}
    >
      <head>
        <link rel="icon" href="/images/logo.jpeg" type="image/jpeg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Hotel",
              name: "Sangam Residency",
              description:
                "A Peaceful Stay for Families and Travellers. Premium lodge in Sagara, Karnataka.",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Behind HP Petrol Bunk, Bangalore-Honnavar Highway",
                addressLocality: "Sagara",
                addressRegion: "Karnataka",
                postalCode: "577401",
                addressCountry: "IN",
              },
              telephone: "+917676393132",
              priceRange: "₹500 - ₹4,000",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.5",
                reviewCount: "120",
                bestRating: "5",
              },
              amenityFeature: [
                { "@type": "LocationFeatureSpecification", name: "Free WiFi" },
                { "@type": "LocationFeatureSpecification", name: "Free Parking" },
                { "@type": "LocationFeatureSpecification", name: "Air Conditioning" },
                { "@type": "LocationFeatureSpecification", name: "24/7 Hot Water" },
                { "@type": "LocationFeatureSpecification", name: "Food Service" },
              ],
              checkinTime: "00:00",
              checkoutTime: "23:59",
            }),
          }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
