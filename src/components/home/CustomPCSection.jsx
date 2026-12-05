import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Cpu, Gpu, MemoryStick, HardDrive } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import WhatsAppButton from "../common/WhatsAppButton";
import { customPCEnquiryMessage } from "@/services/enquiryService";
import { pcBuilds } from "@/data/pc-builds";

export default async function CustomPCSection() {
  const builds = pcBuilds.filter((b) => b.featured);

  return (
    <section className="relative overflow-hidden bg-obsidian py-20 sm:py-28" data-testid="custom-pc-section">
      <div className="absolute inset-0 bg-blueprint-grid opacity-40" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading
          index="04"
          eyebrow="Built By Hand, In Store"
          title="Custom PC showcase."
          description="Example configurations we assemble again and again — every build is tailored to your budget and workload before we order a single part."
          action={
            <Link
              href="/custom-pc"
              data-testid="custom-pc-view-all-link"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white transition-all hover:border-electric/60 hover:text-electric"
            >
              Explore Custom PCs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {builds.map((build, i) => (
            <Reveal key={build.id} delay={i * 0.1} className="h-full">
              <article
                data-testid={`custom-pc-card-${build.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-abyss p-[1px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-accent-gradient opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex h-full flex-col rounded-2xl bg-abyss">
                  <div className="relative h-52 overflow-hidden rounded-t-2xl">
                    <Image
                      src={build.image}
                      alt={`${build.name} custom PC build — ${build.tier}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-abyss via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute left-5 top-5 rounded-full border border-electric/40 bg-obsidian/85 px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider2 text-electric backdrop-blur">
                      {build.tier}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">{build.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{build.description}</p>

                    <dl className="mt-5 flex-1 space-y-2.5 border-t border-white/5 pt-5 font-mono text-[11px]">
                      {[
                        { icon: Cpu, label: "CPU", value: build.processor },
                        { icon: Gpu, label: "GPU", value: build.graphicsCard },
                        { icon: MemoryStick, label: "RAM", value: build.ram },
                        { icon: HardDrive, label: "SSD", value: build.storage },
                      ].map(({ icon: SpecIcon, label, value }) => (
                        <div key={label} className="flex items-center gap-3">
                          <SpecIcon className="h-3.5 w-3.5 shrink-0 text-electric" />
                          <dt className="w-10 shrink-0 text-slate-500">{label}</dt>
                          <dd className="text-slate-300">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <WhatsAppButton
                      size="sm"
                      label={`Enquire — ${build.name}`}
                      message={customPCEnquiryMessage(`${build.name} (${build.tier})`)}
                      testId={`custom-pc-whatsapp-${build.id}`}
                      className="mt-6 w-full"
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
}
