import Image from "next/image";
import Container from "./Container";
import Reveal from "./Reveal";

export default function PageHeader({ eyebrow, title, description, image, imageAlt = "", breadcrumb = null }) {
  return (
    <section className="relative overflow-hidden bg-obsidian pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="absolute inset-0 bg-blueprint-grid opacity-70" aria-hidden="true" />
      <div className="spotlight absolute inset-0" aria-hidden="true" />
      {image && (
        <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block" aria-hidden="true">
          <div className="relative h-full w-full [mask-image:linear-gradient(90deg,transparent,black_45%)]">
            <Image src={image} alt={imageAlt} fill priority sizes="50vw" className="object-cover opacity-40" />
          </div>
        </div>
      )}
      <Container className="relative">
        {breadcrumb && (
          <Reveal y={12}>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider2 text-slate-500">{breadcrumb}</p>
          </Reveal>
        )}
        <Reveal delay={0.05}>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">{description}</p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
