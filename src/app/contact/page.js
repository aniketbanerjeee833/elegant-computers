import PageHeader from "@/components/common/PageHeader";
import Container from "@/components/common/Container";
import ContactForm from "@/components/common/ContactForm";
import Reveal from "@/components/common/Reveal";
import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: "Contact Us — Elegant Computers, Madhyamgram",
  description:
    "Call, WhatsApp or visit Elegant Computers in Madhyamgram, Kolkata. Product enquiries, repairs, custom PC builds and CCTV installation quotes.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Home / Contact"
        title="Talk to us."
        description="The fastest reply is always WhatsApp — but you can call, or just walk in. We're in Madhyamgram, near Debigarh 2no Gate."
        image="/images/shop/counter-display.jpg"
      />

      <section className="bg-stone-50 py-16 sm:py-20" data-testid="contact-page-form-section">
        <Container>
          <ContactForm />
        </Container>
      </section>

      <section className="bg-white pb-20" data-testid="contact-page-map-section">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-ink/8 shadow-card">
              <iframe
                title="Elegant Computers location — Madhyamgram, Kolkata"
                src={BUSINESS.mapEmbedUrl}
                className="h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                data-testid="contact-map-embed"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
