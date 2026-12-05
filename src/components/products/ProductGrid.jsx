import ProductCard from "./ProductCard";
import EmptyState from "../common/EmptyState";
import { PackageSearch } from "lucide-react";

export default function ProductGrid({ products, theme = "light", columns = 3, onReset = null }) {
  if (!products.length) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="No products match your filters"
        text="Try clearing the search or widening the category and brand filters — or WhatsApp us, we often have more in store."
        action={
          onReset && (
            <button
              type="button"
              onClick={onReset}
              data-testid="products-reset-filters"
              className="rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-volt"
            >
              Clear Filters
            </button>
          )
        }
      />
    );
  }

  const cols =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 xl:grid-cols-3";

  return (
    <div className={`grid gap-5 ${cols}`} data-testid="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} theme={theme} />
      ))}
    </div>
  );
}
