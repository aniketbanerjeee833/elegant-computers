import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, BadgeCheck, Store } from "lucide-react";
import Container from "@/components/common/Container";
import ProductGallery from "@/components/products/ProductGallery";
import RelatedProducts from "@/components/products/RelatedProducts";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import Reveal from "@/components/common/Reveal";
import { getAllProducts, getProductBySlug } from "@/services/productService";
import { productEnquiryMessage } from "@/services/enquiryService";
import { formatPrice } from "@/lib/utils";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.brand} ${product.category}`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <section className="bg-stone-50 pb-20 pt-32 sm:pt-36" data-testid="product-detail">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider2 text-slate-500">
              <li>
                <Link href="/" className="transition-colors hover:text-volt" data-testid="breadcrumb-home">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="h-3 w-3" />
              </li>
              <li>
                <Link href="/products" className="transition-colors hover:text-volt" data-testid="breadcrumb-products">
                  Products
                </Link>
              </li>
              <li>
                <ChevronRight className="h-3 w-3" />
              </li>
              <li className="text-ink">{product.name}</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <ProductGallery images={product.images} name={product.name} />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-ink px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider2 text-white">
                    {product.category}
                  </span>
                  <span className="rounded-full border border-volt/30 bg-volt/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider2 text-volt">
                    {product.brand}
                  </span>
                </div>

                <h1 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                  {product.name}
                </h1>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">{product.description}</p>

                <div className="mt-8 flex items-end justify-between border-y border-ink/8 py-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider2 text-slate-500">Price</p>
                    <p className="mt-1.5 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <p className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <Store className="h-4 w-4 text-volt" />
                    Check today's stock in store
                  </p>
                </div>

                <div className="mt-8">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider2 text-slate-500">
                    Technical Specifications
                  </h2>
                  <dl className="mt-4 divide-y divide-ink/5 rounded-2xl border border-ink/8 bg-white" data-testid="product-specifications">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                        <dt className="text-xs font-bold uppercase tracking-wider2 text-slate-500">{key}</dt>
                        <dd className="text-sm font-semibold text-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton
                    size="lg"
                    label="Enquire on WhatsApp"
                    message={productEnquiryMessage(product.name)}
                    testId="product-detail-whatsapp"
                    className="flex-1"
                  />
                  <Link
                    href="/contact"
                    data-testid="product-detail-contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-8 py-4 text-sm font-bold text-ink transition-all hover:border-volt hover:text-volt"
                  >
                    <BadgeCheck className="h-4 w-4" />
                    Contact Us
                  </Link>
                </div>

                <p className="mt-6 font-mono text-[10px] uppercase tracking-wider2 text-slate-400">
                  Demonstration listing — confirm model, price and availability on WhatsApp before visiting.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <RelatedProducts product={product} />
    </>
  );
}
