import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/common/SmoothScroll";
// import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import { BUSINESS, SITE_URL } from "@/lib/constants";
import ScrollToTop from "@/components/common/ScrollToTop";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-display" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans" });
//const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

const siteName = `${BUSINESS.name} — Madhyamgram, Kolkata`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Elegant Computers | Computer Shop, Custom PCs, Repairs & CCTV in Madhyamgram, Kolkata",
    template: "%s | Elegant Computers, Madhyamgram",
  },
  description:
    "Your complete computer & technology solutions partner in Madhyamgram, Kolkata. Laptops, desktops, gaming PCs, components, laptop & desktop repair, and CCTV installation — all under one roof.",
  keywords: [
    "Computer Shop in Madhyamgram",
    "Laptop Repair in Madhyamgram",
    "Computer Parts in Madhyamgram",
    "Gaming PC in Kolkata",
    "CCTV Installation in Madhyamgram",
    "Desktop Repair in Kolkata",
    "Printer Repair in Madhyamgram",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName,
    title: "Elegant Computers — Technology. Performance. Reliability.",
    description:
      "From laptops and desktops to gaming PCs, computer repairs and CCTV installation — complete technology solutions under one roof in Madhyamgram, Kolkata.",
    images: [{ url: "/images/hero/hero-rig.jpg", width: 1200, height: 800, alt: "Elegant Computers — custom gaming PC build" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elegant Computers — Technology. Performance. Reliability.",
    description: "Computer sales, custom PCs, repairs & CCTV installation in Madhyamgram, Kolkata.",
    images: ["/images/hero/hero-rig.jpg"],
  },
  robots: { index: true, follow: true },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": SITE_URL,
  name: BUSINESS.name,
  description: BUSINESS.shortDescription,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero/hero-rig.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.state,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
  areaServed: ["Madhyamgram", "Kolkata", "West Bengal"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Computer Sales, Repairs & CCTV Installation",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Laptop and Desktop Computer Sales" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Laptop Repairing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desktop Computer Repairing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Printer Repairing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom PC Building" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "CCTV Camera Installation" } },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
            <ScrollToTop/>
        </SmoothScroll>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      </body>
    </html>
  );
}
