import { Suspense } from "react";
import PageHeader from "@/components/common/PageHeader";
import Container from "@/components/common/Container";
import ProductExplorer from "@/components/products/ProductExplorer";
import { getAllProducts, getAllBrands, getCategoryNames } from "@/services/productService";

export const metadata = {
  title: "Products — Laptops, Desktops, Components & Peripherals",
  description:
    "Browse laptops, desktops, printers, processors, graphics cards, RAM, monitors and peripherals at Elegant Computers, Madhyamgram. Enquire on WhatsApp for live prices.",
};

export default async function ProductsPage() {
  const [products, brands, categories] = await Promise.all([
    getAllProducts(),
    getAllBrands(),
    getCategoryNames(),
  ]);

  return (
    <>
      <PageHeader
        breadcrumb="Home / Products"
        title="The full catalogue."
        description="Everything on the shelves in one place. This is demonstration data — WhatsApp us for today's actual stock and prices."
        image="/images/products/graphics-cards/gpu-01.jpg"
      />
      <section className="bg-stone-50 py-16 sm:py-20" data-testid="products-catalogue">
        <Container>
          <Suspense fallback={null}>
            <ProductExplorer products={products} categories={categories} brands={brands} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
