import SectionHeading from "../common/SectionHeading";
import ProductGrid from "./ProductGrid";
import { getRelatedProducts } from "@/services/productService";

export default async function RelatedProducts({ product }) {
  const related = await getRelatedProducts(product, 4);
  if (!related.length) return null;

  return (
    <section className="border-t border-ink/8 bg-stone-50 py-20" data-testid="related-products-section">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <SectionHeading
          index=""
          eyebrow="Keep Looking"
          title="Related products."
          theme="light"
        />
        <div className="mt-12">
          <ProductGrid products={related} columns={4} />
        </div>
      </div>
    </section>
  );
}
