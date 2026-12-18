"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ProductGrid from "./ProductGrid";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured first" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function ProductExplorer({ products, categories, brands }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("featured");
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Lock page scroll while the mobile drawer is open (html + body)
  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = drawerOpen ? "hidden" : "";
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const filtered = useMemo(() => {
    let list = [...products];
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (brand !== "All") list = list.filter((p) => p.brand === brand);

    switch (sort) {
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-asc":
        list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
        break;
      case "price-desc":
        list.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, search, category, brand, sort]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setSort("featured");
  };

  const Filters = (
    <div className="space-y-8">
      <div>
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider2 text-slate-500">Category</h3>
        <ul className="mt-4 space-y-1.5">
          {["All", ...categories].map((cat) => (
            <li key={cat}>
              <button
                type="button"
                onClick={() => setCategory(cat)}
                data-testid={`filter-category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                  category === cat ? "bg-ink text-white" : "text-slate-600 hover:bg-stone-100 hover:text-ink"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span className="font-mono text-[10px] text-slate-400">
                    {products.filter((p) => p.category === cat).length}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider2 text-slate-500">Brand</h3>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {["All", ...brands].map((b) => (
            <li key={b}>
              <button
                type="button"
                onClick={() => setBrand(b)}
                data-testid={`filter-brand-${b.toLowerCase().replace(/\s+/g, "-")}`}
                className={`w-full rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                  brand === b
                    ? "border-volt bg-volt/10 text-volt"
                    : "border-ink/10 text-slate-600 hover:border-ink/30 hover:text-ink"
                }`}
              >
                {b}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        data-testid="products-reset-filters-sidebar"
        className="w-full rounded-full border border-ink/15 px-6 py-3 text-sm font-bold text-ink transition-colors hover:border-volt hover:text-volt"
      >
        Reset all filters
      </button>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
      {/* Desktop sidebar: sticky, own scroll, ignored by Lenis */}
      <aside className="hidden lg:block" data-testid="products-sidebar">
        <div
          data-lenis-prevent
          className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain rounded-2xl border border-ink/8 bg-white p-7 shadow-sm"
        >
          {Filters}
        </div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center gap-3" data-testid="products-toolbar">
          <label className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search laptops, GPUs, keyboards…"
              aria-label="Search products"
              data-testid="products-search-input"
              className="w-full rounded-full border border-ink/12 bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-ink placeholder:text-slate-400 outline-none transition-colors focus:border-volt"
            />
          </label>

          <label className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
              data-testid="products-sort-select"
              className="appearance-none rounded-full border border-ink/12 bg-white py-3.5 pl-5 pr-11 text-sm font-semibold text-ink outline-none transition-colors focus:border-volt"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </label>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            data-testid="products-filter-drawer-open"
            className="flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-volt lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>

        <p
          className="mt-4 font-mono text-[11px] uppercase tracking-wider2 text-slate-500"
          data-testid="products-result-count"
        >
          {filtered.length} product{filtered.length === 1 ? "" : "s"}
          {category !== "All" ? ` · ${category}` : ""}
          {brand !== "All" ? ` · ${brand}` : ""}
        </p>

        <div className="mt-6">
          <ProductGrid products={filtered} columns={3} onReset={resetFilters} />
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              data-lenis-prevent
              className="fixed inset-0 z-[80] bg-obsidian/70 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent
              className="fixed inset-y-0 right-0 z-[90] w-[85vw] max-w-sm overflow-y-auto overscroll-contain bg-stone-50 p-6 lg:hidden"
              data-testid="products-filter-drawer"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-ink">Filters</h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  data-testid="products-filter-drawer-close"
                  aria-label="Close filters"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {Filters}
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                data-testid="products-filter-apply"
                className="mt-6 w-full rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white"
              >
                Show {filtered.length} products
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}