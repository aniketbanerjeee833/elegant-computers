import { MapPin, Clock, Navigation } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import { BUSINESS } from "@/lib/constants";

export default function LocationSection() {
  return (
    <section className="bg-stone-50 py-20 sm:py-28" data-testid="location-section">
      <Container>
        <SectionHeading
          index="07"
          eyebrow="Find The Store"
          title="Right here in Madhyamgram."
          description="Walk in with your machine, or ping us on WhatsApp before you come — we will tell you the fastest way to get it fixed."
          theme="light"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-ink/8 bg-white p-8 shadow-sm">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-volt/10 text-volt">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">Elegant Computers</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{BUSINESS.addressLine}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-volt/10 text-volt">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">Shop Hours</h3>
                    {BUSINESS.hours.map((h) => (
                      <p key={h.days} className="mt-1.5 text-sm text-slate-600">
                        <span className="font-semibold text-ink">{h.days}:</span> {h.time}
                      </p>
                    ))}
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-wider2 text-slate-400">
                      Placeholder timings — confirm on call
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={BUSINESS.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="location-directions-link"
                className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-volt"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="h-full overflow-hidden rounded-2xl border border-ink/8 shadow-sm">
              <iframe
                title="Elegant Computers location — Madhyamgram, Kolkata"
                src={BUSINESS.mapEmbedUrl}
                className="h-[360px] w-full lg:h-full lg:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                data-testid="location-map-embed"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
