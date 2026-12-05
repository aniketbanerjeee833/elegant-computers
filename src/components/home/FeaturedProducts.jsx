import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import ProductCard from "../products/ProductCard";
import { getFeaturedProducts } from "@/services/productService";

export default async function FeaturedProducts() {
  const products = (await getFeaturedProducts()).slice(0, 4);

  return (
    <section className="bg-stone-50 py-20 sm:py-28" data-testid="featured-products-section">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Handpicked Hardware"
          title="Featured right now."
          description="A rotating pick from the shelves — the catalogue below is demonstration data, so every price is a simple 'enquire'. WhatsApp us for live stock."
          theme="light"
          action={
            <Link
              href="/products"
              data-testid="featured-view-all-link"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-bold text-ink transition-all hover:border-volt hover:text-volt"
            >
              Browse All Products
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 0.08} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
