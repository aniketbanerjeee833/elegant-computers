"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import { galleryCategories, galleryItems } from "@/data/gallery";

export default function ShopGallery() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const items = galleryItems.filter((g) => filter === "All" || g.category === filter);

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") setActive(null);
    },
    []
  );

  useEffect(() => {
    if (active) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, onKeyDown]);

  return (
    <section className="relative overflow-hidden bg-obsidian py-20 sm:py-28" data-testid="shop-gallery-section">
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Shop Gallery"
          title="Step inside Elegant Computers."
          description="The store floor, the workbench, the builds and the installations. Tap any frame to view it large."
        />

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Gallery filters">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                data-testid={`gallery-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={`rounded-full px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider2 transition-all duration-300 ${
                  filter === cat
                    ? "bg-accent-gradient text-obsidian shadow-glow-sm"
                    : "border border-white/12 text-slate-400 hover:border-electric/50 hover:text-electric"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.08} className="h-full">
              <button
                type="button"
                onClick={() => setActive(item)}
                data-testid={`gallery-item-${item.id}`}
                aria-label={`Open image: ${item.caption}`}
                className={`group relative w-full overflow-hidden rounded-2xl border border-white/8 ${
                  i % 5 === 0 ? "aspect-[4/5] md:row-span-2 md:aspect-auto md:h-full" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian/70 text-electric opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
                <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-wider2 text-slate-300">
                  {item.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 p-5 backdrop-blur-xl sm:p-12"
            onClick={() => setActive(null)}
            data-testid="gallery-lightbox"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              data-testid="gallery-lightbox-close"
              aria-label="Close image preview"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-electric hover:text-electric"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.figure
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-full w-full max-w-4xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                <Image src={active.src} alt={active.alt} fill sizes="90vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 flex items-center justify-between font-mono text-xs text-slate-400">
                <span>{active.caption}</span>
                <span className="text-electric">{active.category}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
