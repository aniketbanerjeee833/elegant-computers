import Container from "../common/Container";
import Reveal from "../common/Reveal";

export default function BrandsSection() {
  return (
    <section className="border-y border-ink/8 bg-stone-50 py-12" data-testid="brands-section">
      <Container>
        <Reveal>
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider2 text-slate-500">
              Genuine components from leading brands
            </p>
            <p className="max-w-lg text-xs leading-relaxed text-slate-400">
              Official brand associations will be listed once confirmed by the business.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
