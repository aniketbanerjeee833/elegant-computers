import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import { getShowcaseCategories } from "@/services/categoryService";

export default async function CategorySection() {
  const categories = await getShowcaseCategories();

  return (
    <section className="bg-stone-50 py-20 sm:py-28" data-testid="category-section">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Browse The Store"
          title="Everything a computer user needs, under one roof."
          description="From a student's first laptop to a tournament-grade rig — browse by category and enquire in one tap."
          theme="light"
          action={
            <Link
              href="/products"
              data-testid="category-view-all-link"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-bold text-ink transition-all hover:border-volt hover:text-volt"
            >
              View Full Catalogue
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 4) * 0.08} className="h-full">
              <Link
                href={cat.href}
                data-testid={`category-card-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="group relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card sm:min-h-[280px]"
              >
                <Image
                  src={cat.image}
                  alt={`${cat.name} available at Elegant Computers`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 300px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative p-5 sm:p-6">
                  <h3 className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 hidden text-xs leading-relaxed text-slate-300 sm:block">{cat.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider2 text-electric">
                    Explore
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
