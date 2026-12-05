export const BUSINESS = {
  name: "Elegant Computers",
  legalName: "Elegant Computers",
  tagline: "Your Complete Computer & Technology Solutions Partner.",
  shortDescription:
    "From laptops and desktops to gaming PCs, computer repairs and CCTV installation, Elegant Computers brings complete technology solutions under one roof.",
  address: {
    street: "Debigarh 2no Gate",
    locality: "Madhyamgram",
    city: "Kolkata",
    state: "West Bengal",
    country: "India",
  },
  addressLine: "Debigarh 2no Gate, Madhyamgram, Kolkata, West Bengal, India",
  // PLACEHOLDER — replace with the real phone / WhatsApp number (country code + number, digits only).
  whatsappNumber: "918240453742",
  phoneDisplay: "+91 8240453742", // PLACEHOLDER — replace once confirmed
  email: null, // PLACEHOLDER — set when confirmed
  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 9:00 PM" }, // PLACEHOLDER — confirm actual hours
    { days: "Sunday", time: "11:00 AM – 6:00 PM" }, // PLACEHOLDER — confirm actual hours
  ],
  mapEmbedUrl: "https://www.google.com/maps?q=Madhyamgram,+Kolkata,+West+Bengal&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Madhyamgram,+Kolkata,+West+Bengal",
  social: {
    facebook: null, // PLACEHOLDER — set when confirmed
    instagram: null,
    youtube: null,
  },
  geo: { lat: 22.6989, lng: 88.4526 },
};

export const SITE_URL = "https://elegantcomputers-madhyamgram.vercel.app"; // PLACEHOLDER — update after domain purchase

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Gaming", href: "/gaming" },
  { label: "Custom PC", href: "/custom-pc" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_PRODUCT_LINKS = [
  { label: "All Products", href: "/products" },
  { label: "Laptops", href: "/products?category=Laptops" },
  { label: "Desktops", href: "/products?category=Desktops" },
  { label: "Components", href: "/products?category=Graphics+Cards" },
  { label: "Monitors", href: "/products?category=Monitors" },
  { label: "Gaming Zone", href: "/gaming" },
  { label: "Custom PC", href: "/custom-pc" },
];

export const FOOTER_SERVICE_LINKS = [
  { label: "Laptop Repair", href: "/services#laptop-repair" },
  { label: "Desktop Repair", href: "/services#desktop-repair" },
  { label: "Printer Repair", href: "/services#printer-repair" },
  { label: "PC Building", href: "/custom-pc" },
  { label: "Upgrades", href: "/services#computer-upgrades" },
  { label: "CCTV Installation", href: "/cctv-installation" },
];
