import PageHeader from "@/components/common/PageHeader";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import Marquee from "@/components/common/Marquee";
import ProductGrid from "@/components/products/ProductGrid";
import ContactCTA from "@/components/home/ContactCTA";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllProducts } from "@/services/productService";
import { pcBuilds } from "@/data/pc-builds";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { customPCEnquiryMessage } from "@/services/enquiryService";

export const metadata = {
  title: "Gaming Zone — Gaming PCs, Laptops, GPUs & Gear",
  description:
    "Gaming desktop PCs, laptops, graphics cards, high-refresh monitors, mechanical keyboards, mice and headsets at Elegant Computers, Madhyamgram, Kolkata.",
};

const GAMING_CATEGORIES = new Set([
  "Laptops",
  "Desktops",
  "Graphics Cards",
  "Monitors",
  "Keyboards",
  "Mouse",
  "Accessories",
]);

export default async function GamingPage() {
  const all = await getAllProducts();
  const gear = all.filter((p) => GAMING_CATEGORIES.has(p.category)).slice(0, 8);
  const rigs = pcBuilds.filter((b) => b.segment === "Gaming");

  return (
    <>
      <PageHeader
        breadcrumb="Home / Gaming"
        title="Gaming Zone."
        description="Rigs that hold 144 FPS, GPUs that don't blink and gear that survives tilt — all assembled and tuned by hand in Madhyamgram."
        image="/images/gaming/battlestation.jpg"
      />

      <Marquee
        items={["High-FPS Rigs", "GeForce RTX Builds", "Mechanical Keyboards", "144Hz+ Monitors", "RGB Everything", "Liquid Cooling"]}
        dark
      />

      <section className="relative overflow-hidden bg-obsidian py-20 sm:py-24" data-testid="gaming-hero-showcase">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-electric/20 shadow-glow">
                <Image
                  src="/images/gaming/battlestation.jpg"
                  alt="Full RGB gaming battlestation setup"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">01 — The Rig Room</p>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-3xl">
                Your next battlestation starts here.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Tell us the titles you play and the monitor you're aiming for. We build the machine around the frame
                rate you want — then stress-test it before you take it home.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {rigs.map((rig) => (
                  <div key={rig.id} className="rounded-2xl border border-white/8 bg-abyss p-5" data-testid={`gaming-rig-${rig.id}`}>
                    <p className="font-display text-sm font-bold text-white">{rig.name}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider2 text-electric">{rig.tier}</p>
                    <p className="mt-3 text-[11px] leading-relaxed text-slate-400">{rig.processor} · {rig.graphicsCard}</p>
                    <Link
                      href={`/custom-pc#${rig.id}`}
                      data-testid={`gaming-rig-link-${rig.id}`}
                      className="group mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-electric"
                    >
                      View build
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <WhatsAppButton
                  size="lg"
                  label="Plan My Rig on WhatsApp"
                  message={customPCEnquiryMessage()}
                  testId="gaming-whatsapp-cta"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-stone-50 py-20 sm:py-24" data-testid="gaming-gear-section">
        <Container>
          <SectionHeading
            index="02"
            eyebrow="Gear Up"
            title="Gaming hardware on the shelf."
            description="Graphics cards, monitors, keyboards, mice, headsets and controllers — browse, then enquire on WhatsApp for today's prices."
            theme="light"
          />
          <div className="mt-14">
            <ProductGrid products={gear} columns={4} />
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
