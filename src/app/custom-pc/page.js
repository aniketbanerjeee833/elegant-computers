import PageHeader from "@/components/common/PageHeader";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import ContactCTA from "@/components/home/ContactCTA";
import Image from "next/image";
import { Cpu, Gpu, MemoryStick, HardDrive, CircuitBoard, Fan } from "lucide-react";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { customPCEnquiryMessage } from "@/services/enquiryService";
import { pcBuilds } from "@/data/pc-builds";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  title: "Custom PC Building — Gaming, Workstation & Office PCs",
  description:
    "Custom-built gaming rigs, professional workstations and office PCs, assembled and stress-tested by Elegant Computers in Madhyamgram, Kolkata. Enquire on WhatsApp.",
};

const SEGMENTS = [
  { key: "Gaming", title: "Gaming PC Builds", text: "Frame-rate-first builds, tuned to the titles and monitor you actually play on." },
  { key: "Workstation", title: "Workstation Builds", text: "Sustained-load machines for design, editing, development and production work." },
  { key: "Office", title: "Office & Productivity PCs", text: "Quiet, compact, dependable machines for counters, desks and home offices." },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Tell us the workload", text: "Games, apps and budget — over WhatsApp, a call or at the counter." },
  { step: "02", title: "Get a straight quote", text: "A part-by-part configuration with today's prices. No mystery line items." },
  { step: "03", title: "We build & burn-test", text: "Hand assembly, clean cabling and a stress test before handover." },
  { step: "04", title: "Collect & stay supported", text: "Pickup from Madhyamgram with post-build help whenever you need it." },
];

export default function CustomPCPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Home / Custom PC"
        title="Custom PC building."
        description="Built around your budget and workload — assembled by hand, cable-managed properly, and stress-tested before it leaves the shop. No configurator gimmicks, just a conversation."
        image="/images/custom-builds/build-01.jpg"
      />

      {SEGMENTS.map((segment, si) => {
        const builds = pcBuilds.filter((b) => b.segment === segment.key);
        const dark = si % 2 === 0;
        return (
          <section
            key={segment.key}
            className={dark ? "bg-obsidian py-20 sm:py-24" : "bg-stone-50 py-20 sm:py-24"}
            data-testid={`custom-pc-segment-${segment.key.toLowerCase()}`}
          >
            <Container>
              <SectionHeading
                index={`0${si + 1}`}
                eyebrow={segment.title}
                title={segment.title}
                description={segment.text}
                theme={dark ? "dark" : "light"}
              />
              <div className="mt-14 grid gap-5 md:grid-cols-2">
                {builds.map((build, i) => (
                  <Reveal key={build.id} delay={i * 0.08} className="h-full">
                    <article
                      id={build.id}
                      data-testid={`build-card-${build.id}`}
                      className={`group flex h-full flex-col overflow-hidden rounded-2xl border sm:flex-row ${
                        dark
                          ? "border-white/8 bg-abyss hover:border-electric/40"
                          : "border-ink/8 bg-white shadow-sm hover:shadow-card"
                      } transition-all duration-500 hover:-translate-y-1`}
                    >
                      <div className="relative h-56 w-full overflow-hidden sm:h-auto sm:w-2/5">
                        <Image
                          src={build.image}
                          alt={`${build.name} — ${build.tier} custom PC build`}
                          fill
                          sizes="(max-width: 768px) 100vw, 300px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-obsidian/85 px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider2 text-electric backdrop-blur">
                          {build.tier}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className={`font-display text-base font-bold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
                          {build.name}
                        </h3>
                        <p className={`mt-2 text-xs leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>
                          {build.description}
                        </p>
                        <dl className="mt-5 flex-1 space-y-2 font-mono text-[11px]">
                          {[
                            { icon: Cpu, value: build.processor },
                            { icon: Gpu, value: build.graphicsCard },
                            { icon: MemoryStick, value: build.ram },
                            { icon: HardDrive, value: build.storage },
                            { icon: CircuitBoard, value: build.motherboard },
                            { icon: Fan, value: build.cooling },
                          ].map(({ icon: Icon, value }, vi) => (
                            <div key={vi} className="flex items-center gap-3">
                              <Icon className={`h-3.5 w-3.5 shrink-0 ${dark ? "text-electric" : "text-volt"}`} />
                              <dd className={dark ? "text-slate-300" : "text-slate-700"}>{value}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className={`mt-5 flex items-center justify-between border-t pt-4 ${dark ? "border-white/8" : "border-ink/8"}`}>
                          <span className={`font-display text-sm font-extrabold ${dark ? "text-white" : "text-ink"}`}>
                            {formatPrice(build.price)}
                          </span>
                          <WhatsAppButton
                            size="sm"
                            variant={dark ? "outline" : "light"}
                            label="Enquire"
                            message={customPCEnquiryMessage(`${build.name} (${build.tier})`)}
                            testId={`build-whatsapp-${build.id}`}
                          />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <section className="bg-white py-20 sm:py-24" data-testid="custom-pc-process">
        <Container>
          <SectionHeading
            index="04"
            eyebrow="How A Build Happens"
            title="From WhatsApp message to running rig."
            theme="light"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08} className="h-full">
                <div className="relative h-full rounded-2xl border border-ink/8 bg-stone-50 p-7">
                  <span className="font-display text-3xl font-extrabold" style={{ WebkitTextStroke: "1.5px rgba(0,102,255,0.5)", color: "transparent" }}>
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-12 text-center">
              <WhatsAppButton
                size="lg"
                label="Start My Custom PC Enquiry"
                message={customPCEnquiryMessage()}
                testId="custom-pc-hero-whatsapp"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
