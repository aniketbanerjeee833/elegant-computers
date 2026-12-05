import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import Container from "../common/Container";
import Reveal from "../common/Reveal";
import WhatsAppButton from "../common/WhatsAppButton";
import { BUSINESS } from "@/lib/constants";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-obsidian py-20 sm:py-24" data-testid="contact-cta-section">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-electric/25 bg-abyss px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="absolute inset-0 bg-blueprint-grid opacity-60" aria-hidden="true" />
            <div className="spotlight absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">
                Talk to us — no hold music, no ticket numbers
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl">
                Looking for the Right Computer Solution?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Tell us what you need — a new machine, a repair, an upgrade or a surveillance setup — and we will
                reply with a straight answer on WhatsApp.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4" data-testid="contact-cta-buttons">
                <WhatsAppButton size="lg" label="WhatsApp Enquiry" testId="cta-whatsapp-button" />
                <a
                  href={`tel:${BUSINESS.phoneDisplay.replace(/\s/g, "")}`}
                  data-testid="cta-call-button"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/60 hover:bg-electric/10"
                >
                  <Phone className="h-4 w-4 text-electric" />
                  Call Now
                </a>
                <Link
                  href="/products"
                  data-testid="cta-products-button"
                  className="group inline-flex items-center gap-2 rounded-full px-4 py-4 text-sm font-bold text-slate-300 transition-colors hover:text-electric"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
