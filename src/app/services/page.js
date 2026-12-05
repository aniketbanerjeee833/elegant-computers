import PageHeader from "@/components/common/PageHeader";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import ContactCTA from "@/components/home/ContactCTA";
import Image from "next/image";
import Link from "next/link";
import * as Lucide from "lucide-react";
import { Check } from "lucide-react";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { repairEnquiryMessage } from "@/services/enquiryService";
import { getAllServices } from "@/services/serviceService";

export const metadata = {
  title: "Services — Laptop, Desktop & Printer Repair, Upgrades, CCTV",
  description:
    "Laptop repair, desktop repair, printer repair, custom PC building, hardware upgrades and CCTV installation in Madhyamgram, Kolkata — Elegant Computers.",
};

export default async function ServicesPage() {
  const services = await getAllServices();

  return (
    <>
      <PageHeader
        breadcrumb="Home / Services"
        title="Repairs, upgrades & installations."
        description="Bring the problem, leave with a plan. Every service starts with an honest diagnosis and a straight quote — on WhatsApp or at the counter."
        image="/images/services/laptop-repair/laptop-repair.jpg"
      />

      <section className="bg-stone-50 py-16 sm:py-20" data-testid="services-list">
        <Container>
          <div className="space-y-20">
            {services.map((service, i) => {
              const Icon = Lucide[service.icon] || Lucide.Wrench;
              const reversed = i % 2 === 1;
              const linkHref = service.slug === "custom-pc-building" ? "/custom-pc" : service.slug === "cctv-installation" ? "/cctv-installation" : `/services#${service.slug}`;
              return (
                <Reveal key={service.slug}>
                  <article
                    id={service.slug}
                    data-testid={`service-detail-${service.slug}`}
                    className={`grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 ${
                      reversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink/8 shadow-card">
                      <Image
                        src={service.image}
                        alt={`${service.title} at Elegant Computers, Madhyamgram`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-electric/30 bg-obsidian/85 text-electric backdrop-blur">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider2 text-volt">
                        0{i + 1} — {service.shortTitle}
                      </p>
                      <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{service.description}</p>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {service.covers.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 rounded-xl border border-ink/8 bg-white px-4 py-3">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-volt" />
                            <span className="text-sm font-semibold text-ink">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <WhatsAppButton
                          size="md"
                          label="Enquire on WhatsApp"
                          message={repairEnquiryMessage(service.title)}
                          testId={`service-detail-whatsapp-${service.slug}`}
                        />
                        {service.slug === "custom-pc-building" && (
                          <Link
                            href={linkHref}
                            data-testid="service-detail-custom-pc-link"
                            className="inline-flex items-center gap-2 text-sm font-bold text-volt transition-colors hover:text-ink"
                          >
                            View custom builds
                            <Lucide.ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                        {service.slug === "cctv-installation" && (
                          <Link
                            href={linkHref}
                            data-testid="service-detail-cctv-link"
                            className="inline-flex items-center gap-2 text-sm font-bold text-volt transition-colors hover:text-ink"
                          >
                            View CCTV page
                            <Lucide.ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
