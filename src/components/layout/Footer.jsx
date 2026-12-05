import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import Logo from "../common/Logo";
import WhatsAppButton from "../common/WhatsAppButton";
import Container from "../common/Container";
import { BUSINESS, FOOTER_PRODUCT_LINKS, FOOTER_SERVICE_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-obsidian" data-testid="site-footer">
      <Container className="pb-10 pt-20">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none whitespace-nowrap font-display text-[13vw] font-extrabold leading-none tracking-tight text-outline-white opacity-60 lg:text-[10rem]"
        >
          ELEGANT
        </p>

        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">{BUSINESS.shortDescription}</p>
            <WhatsAppButton
              size="sm"
              label="WhatsApp Enquiry"
              testId="footer-whatsapp-cta"
              className="mt-6"
            />
            <p className="mt-6 font-mono text-[10px] uppercase tracking-wider2 text-slate-600">
              Social profiles coming soon
            </p>
          </div>

          <nav aria-label="Product links" data-testid="footer-product-links">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">Products</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Service links" data-testid="footer-service-links">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">Services</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-testid="footer-contact-block">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider2 text-electric">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                <span>{BUSINESS.addressLine}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                <span>
                  {BUSINESS.phoneDisplay}
                  <span className="block font-mono text-[10px] uppercase tracking-wider2 text-slate-600">
                    Placeholder — number to be confirmed
                  </span>
                </span>
              </li>
              {BUSINESS.hours.map((h) => (
                <li key={h.days} className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <span>
                    {h.days}: {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Elegant Computers · Madhyamgram, Kolkata. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-wider2 text-slate-600">
            Product listings are demonstration data — enquire for live stock &amp; pricing
          </p>
        </div>
      </Container>
    </footer>
  );
}
