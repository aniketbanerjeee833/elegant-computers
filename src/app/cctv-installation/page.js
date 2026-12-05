import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home, Building2, Warehouse, Check, Cctv, ShieldCheck, Server, MonitorPlay } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import ContactCTA from "@/components/home/ContactCTA";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { cctvEnquiryMessage } from "@/services/enquiryService";

export const metadata = {
  title: "CCTV Installation — Cameras, DVR/NVR Setup in Madhyamgram",
  description:
    "Indoor and outdoor CCTV camera installation with DVR/NVR configuration in Madhyamgram, Kolkata. Home, shop and commercial surveillance by Elegant Computers.",
};

const WHAT_WE_DO = [
  {
    icon: Cctv,
    title: "CCTV Camera Installation",
    text: "Planned camera placement, clean wiring and proper mounting — dome, bullet and PTZ cameras installed to actually cover the angles that matter.",
    image: "/images/services/cctv/cctv-03.jpg",
  },
  {
    icon: ShieldCheck,
    title: "Indoor & Outdoor Surveillance",
    text: "Weather-sealed outdoor units and discreet indoor domes, night-vision ready, positioned after a walk-through of your premises.",
    image: "/images/services/cctv/cctv-04.jpg",
  },
  {
    icon: Server,
    title: "DVR / NVR Setup & Configuration",
    text: "Recorder setup, surveillance-grade hard disks, recording schedules and playback training — so reviewing footage is easy.",
    image: "/images/services/cctv/cctv-02.jpg",
  },
  {
    icon: MonitorPlay,
    title: "View From Anywhere",
    text: "Mobile and remote viewing configuration so you can check your cameras from your phone, wherever you are.",
    image: "/images/services/cctv/cctv-05.jpg",
  },
];

const PACKAGES = [
  {
    icon: Home,
    name: "Home Kit",
    range: "Up to 4 cameras",
    points: ["Indoor + outdoor mix", "DVR/NVR with storage", "Mobile viewing setup"],
  },
  {
    icon: Building2,
    name: "Shop & Office",
    range: "4–8 cameras",
    points: ["Counter & entry coverage", "Night-vision outdoor units", "Playback training for staff"],
  },
  {
    icon: Warehouse,
    name: "Commercial",
    range: "8–16 cameras",
    points: ["NVR multi-channel setup", "Surveillance-grade HDDs", "Site survey & planning"],
  },
];

const GALLERY = [
  { src: "/images/services/cctv/cctv-01.jpg", alt: "Dome CCTV camera installed on an interior wall", caption: "Indoor dome install" },
  { src: "/images/services/cctv/cctv-02.jpg", alt: "Grid of installed CCTV cameras", caption: "Multi-camera setup" },
  { src: "/images/services/cctv/cctv-03.jpg", alt: "Outdoor bullet camera on a building facade", caption: "Outdoor facade unit" },
  { src: "/images/services/cctv/cctv-04.jpg", alt: "Weatherproof surveillance camera on a post", caption: "Weatherproof post mount" },
];

export default function CCTVPage() {
  return (
    <>
      <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-obsidian" data-testid="cctv-hero">
        <Image
          src="/images/services/cctv/cctv-04.jpg"
          alt="CCTV surveillance camera installed outdoors"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 bg-blueprint-grid opacity-40" aria-hidden="true" />
        <Container className="relative pb-20 pt-40">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">
              Elegant Computers — Security Systems
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              CCTV installation, done properly.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Indoor and outdoor surveillance for homes, shops and commercial spaces in and around Madhyamgram —
              cameras, DVR/NVR, wiring and mobile viewing, installed and configured end to end.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <WhatsAppButton size="lg" label="Get CCTV Quote on WhatsApp" message={cctvEnquiryMessage()} testId="cctv-hero-whatsapp" />
              <Link
                href="/contact"
                data-testid="cctv-hero-contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-8 py-4 text-sm font-bold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-electric/60"
              >
                Visit the shop
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-stone-50 py-20 sm:py-24" data-testid="cctv-what-we-do">
        <Container>
          <SectionHeading
            index="01"
            eyebrow="What We Install"
            title="Complete surveillance, end to end."
            description="From a single camera over the till to a 16-channel commercial setup — planned, wired and configured by the same local team."
            theme="light"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/8 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card" data-testid={`cctv-service-${i}`}>
                  <div className="relative h-44 overflow-hidden">
                    <Image src={item.image} alt={item.title} fill sizes="(max-width: 1024px) 50vw, 300px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-volt/10 text-volt">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-[15px] font-bold tracking-tight text-ink">{item.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-obsidian py-20 sm:py-24" data-testid="cctv-packages">
        <div className="absolute inset-0 bg-blueprint-grid opacity-40" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            index="02"
            eyebrow="Typical Setups"
            title="Three starting points. Every quote is custom."
            description="Tell us your space and we'll walk the premises before quoting — these are only reference setups."
            action={
              <WhatsAppButton
                size="sm"
                variant="outline"
                label="Ask for a site survey"
                message={cctvEnquiryMessage()}
                testId="cctv-survey-whatsapp"
              />
            }
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {PACKAGES.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 0.1} className="h-full">
                <article
                  data-testid={`cctv-package-${pkg.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group relative flex h-full flex-col rounded-2xl border border-white/8 bg-abyss p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-electric/40 hover:shadow-glow-sm"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-gradient text-obsidian">
                    <pkg.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-white">{pkg.name}</h3>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider2 text-electric">{pkg.range}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {pkg.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        <span className="text-sm text-slate-300">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <WhatsAppButton
                    size="sm"
                    label={`Enquire — ${pkg.name}`}
                    message={`Hello Elegant Computers, I am interested in CCTV installation — the ${pkg.name} (${pkg.range}). Please share the details.`}
                    testId={`cctv-package-whatsapp-${i}`}
                    className="mt-8 w-full"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24" data-testid="cctv-gallery">
        <Container>
          <SectionHeading
            index="03"
            eyebrow="Installations"
            title="Cameras in the wild."
            description="A look at typical installation work. Actual project photographs will be added as they are documented."
            theme="light"
          />
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {GALLERY.map((item, i) => (
              <Reveal key={item.src} delay={(i % 4) * 0.08}>
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink/8" data-testid={`cctv-gallery-item-${i}`}>
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 50vw, 300px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 to-transparent" aria-hidden="true" />
                  <figcaption className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-wider2 text-slate-200">
                    {item.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
