import Hero from "@/components/home/Hero";
import Marquee from "@/components/common/Marquee";
import CategorySection from "@/components/home/CategorySection";
import ServicesSection from "@/components/home/ServicesSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CustomPCSection from "@/components/home/CustomPCSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import BrandsSection from "@/components/home/BrandsSection";
import ShopGallery from "@/components/home/ShopGallery";
import ContactCTA from "@/components/home/ContactCTA";
import LocationSection from "@/components/home/LocationSection";

const MARQUEE_ITEMS = [
  "Custom-Built Gaming Rigs",
  "Laptop & Desktop Repair",
  "Genuine Components",
  "CCTV & DVR/NVR Setup",
  "Madhyamgram · Kolkata",
  "Hardware Upgrades",
  "Printers & Peripherals",
  "Straight Answers on WhatsApp",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_ITEMS} />
      <CategorySection />
      <ServicesSection />
      <FeaturedProducts />
      <CustomPCSection />
      <WhyChooseUs />
      <BrandsSection />
      <ShopGallery />
      <ContactCTA />
      <LocationSection />
    </>
  );
}
