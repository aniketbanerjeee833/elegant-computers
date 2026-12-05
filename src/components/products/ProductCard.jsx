import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import WhatsAppButton from "../common/WhatsAppButton";
import { productEnquiryMessage } from "@/services/enquiryService";
import { formatPrice } from "@/lib/utils";

export default function ProductCard({ product, theme = "light" }) {
  const light = theme === "light";
  return (
    <article
      data-testid={`product-card-${product.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-500 hover:-translate-y-1.5 ${
        light
          ? "border-ink/8 bg-white shadow-sm hover:shadow-card"
          : "border-white/8 bg-abyss hover:border-electric/40 hover:shadow-glow-sm"
      }`}
    >
      <Link
        href={`/products/${product.slug}`}
        data-testid={`product-card-image-link-${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={product.images[0]}
          alt={`${product.name} — ${product.brand} ${product.category} at Elegant Computers`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-obsidian/80 px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider2 text-electric backdrop-blur">
          {product.brand}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className={`font-mono text-[10px] uppercase tracking-wider2 ${light ? "text-volt" : "text-electric"}`}>
          {product.category}
        </p>
        <Link href={`/products/${product.slug}`} data-testid={`product-card-title-link-${product.slug}`}>
          <h3 className={`mt-1.5 font-display text-[15px] font-bold leading-snug tracking-tight ${light ? "text-ink hover:text-volt" : "text-white hover:text-electric"} transition-colors`}>
            {product.name}
          </h3>
        </Link>
        <p className={`mt-2 line-clamp-2 flex-1 text-xs leading-relaxed ${light ? "text-slate-600" : "text-slate-400"}`}>
          {product.description}
        </p>

        <div className={`mt-4 flex items-center justify-between border-t pt-4 ${light ? "border-ink/8" : "border-white/8"}`}>
          <span className={`font-display text-sm font-extrabold ${light ? "text-ink" : "text-white"}`}>
            {formatPrice(product.price)}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider2 text-slate-500">
            Details
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        <WhatsAppButton
          size="sm"
          variant={light ? "light" : "outline"}
          label="Enquire on WhatsApp"
          message={productEnquiryMessage(product.name)}
          testId={`product-whatsapp-${product.slug}`}
          className="mt-4 w-full"
        />
      </div>
    </article>
  );
}
