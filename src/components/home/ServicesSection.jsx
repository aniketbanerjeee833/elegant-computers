import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as Lucide from "lucide-react";
import Image from "next/image";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import WhatsAppButton from "../common/WhatsAppButton";
import { repairEnquiryMessage } from "@/services/enquiryService";
import { getAllServices } from "@/services/serviceService";

export default async function ServicesSection() {
  const services = (await getAllServices()).slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-obsidian py-20 sm:py-28" data-testid="services-section">
      <div className="absolute inset-0 bg-blueprint-grid opacity-50" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading
          index="02"
          eyebrow="What We Fix & Build"
          title="A service bench you can actually talk to."
          description="Repairs, upgrades, custom builds and surveillance — handled by people who explain the problem in plain language before quoting a rupee."
          action={
            <Link
              href="/services"
              data-testid="services-view-all-link"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white transition-all hover:border-electric/60 hover:text-electric"
            >
              All Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = Lucide[service.icon] || Lucide.Wrench;
            return (
              <Reveal key={service.slug} delay={(i % 3) * 0.08} className="h-full">
                <article
                  data-testid={`service-card-${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-abyss transition-all duration-500 hover:-translate-y-1.5 hover:border-electric/40 hover:shadow-glow-sm"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} service at Elegant Computers`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-abyss to-transparent" aria-hidden="true" />
                    <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-electric/30 bg-obsidian/85 text-electric backdrop-blur">
                      <Icon className="h-4.5 w-4.5 h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-base font-bold tracking-tight text-white">{service.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">{service.short}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                      <Link
                        href={`/services#${service.slug}`}
                        data-testid={`service-learn-more-${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider2 text-electric transition-colors hover:text-electric-soft"
                      >
                        Learn More
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <WhatsAppButton
                        size="sm"
                        variant="outline"
                        label="Enquire"
                        message={repairEnquiryMessage(service.title)}
                        testId={`service-whatsapp-${service.slug}`}
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
