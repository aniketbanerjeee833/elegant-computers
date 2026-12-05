"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ProductGallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] || images[0];

  return (
    <div data-testid="product-gallery">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink/8 bg-stone-100">
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={active}
            alt={`${name} — photo ${activeIndex + 1} of ${images.length}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </motion.div>
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              data-testid={`product-thumbnail-${i}`}
              className={`relative aspect-[4/3] w-24 overflow-hidden rounded-xl border-2 transition-all ${
                i === activeIndex ? "border-volt" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={img} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
