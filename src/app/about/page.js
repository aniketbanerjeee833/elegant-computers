import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Store, Cpu, Cctv, Wrench } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import ShopGallery from "@/components/home/ShopGallery";
import LocationSection from "@/components/home/LocationSection";
import ContactCTA from "@/components/home/ContactCTA";
import Marquee from "@/components/common/Marquee";
import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: "About Us — Elegant Computers, Madhyamgram",
  description:
    "Elegant Computers is a complete computer and technology solutions partner in Madhyamgram, Kolkata — sales, custom PC building, repairs and CCTV installation.",
};

const PILLARS = [
  {
    icon: Store,
    title: "Sales & Hardware",
    text: "Laptops, desktops, printers, components and peripherals — matched to your actual needs and budget, not just the shelf's margins.",
  },
  {
    icon: Cpu,
    title: "Custom Builds",
    text: "Gaming rigs, workstations and office PCs hand-assembled in store, cable-managed and stress-tested before handover.",
  },
  {
    icon: Wrench,
    title: "Repairs & Upgrades",
    text: "Laptop, desktop and printer repair with honest diagnosis — plus RAM, SSD and GPU upgrades that give machines a second life.",
  },
  {
    icon: Cctv,
    title: "Surveillance",
    text: "CCTV camera installation with DVR/NVR setup and mobile viewing for homes, shops and commercial spaces.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-obsidian pb-20 pt-36 sm:pt-44" data-testid="about-hero">
        <div className="absolute inset-0 bg-blueprint-grid opacity-60" aria-hidden="true" />
        <div className="spotlight absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">
                  <MapPin className="h-3.5 w-3.5" />
                  {BUSINESS.addressLine}
                </p>
                <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
                  Your complete computer &amp; technology solutions partner.
                </h1>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                  Elegant Computers is a neighbourhood technology shop in Madhyamgram, Kolkata — the place you walk
                  into with a slow laptop, a gaming dream, a printer that gave up, or a shop that needs watching. We
                  sell the hardware, we build the machines, and we fix them when things go wrong.
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                  Everything is handled by the same local team: no call centres, no ticket queues. Just a counter, a
                  workbench and a straight answer — in store or on WhatsApp.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    data-testid="about-contact-cta"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-accent-gradient px-8 py-4 text-sm font-bold text-obsidian shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Visit the shop
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/services"
                    data-testid="about-services-cta"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/60"
                  >
                    See what we fix
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-card">
                <Image
                  src="/images/shop/shop-interior.jpg"
                  alt="Inside Elegant Computers, Madhyamgram — representative photo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <p className="absolute bottom-4 left-4 rounded-full bg-obsidian/85 px-4 py-2 font-mono text-[9px] uppercase tracking-wider2 text-slate-300 backdrop-blur">
                  Representative image — real shop photos coming soon
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Marquee
        items={["Computer Sales", "Custom PC Builds", "Laptop Repair", "CCTV Installation", "Madhyamgram · Kolkata", "Honest Diagnosis"]}
      />

      <section className="bg-white py-20 sm:py-24" data-testid="about-pillars">
        <Container>
          <SectionHeading
            index="01"
            eyebrow="What The Shop Does"
            title="Four pillars, one counter."
            theme="light"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={(i % 4) * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-ink/8 bg-stone-50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-volt/40 hover:bg-white hover:shadow-card" data-testid={`about-pillar-${i}`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient text-obsidian">
                    <pillar.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-base font-bold tracking-tight text-ink">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ShopGallery />
      <LocationSection />
      <ContactCTA />
    </>
  );
}
