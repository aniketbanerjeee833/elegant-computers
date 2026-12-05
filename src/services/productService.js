import { products, featuredProducts } from "@/data/products";
import { productCategories } from "@/data/categories";

const delay = () => new Promise((r) => setTimeout(r, 0));

export async function getAllProducts() {
  await delay();
  return products;
}

export async function getFeaturedProducts() {
  await delay();
  return featuredProducts;
}

export async function getProductBySlug(slug) {
  await delay();
  return products.find((p) => p.slug === slug) || null;
}

export async function getProductsByCategory(categoryName) {
  await delay();
  if (!categoryName) return products;
  return products.filter(
    (p) => p.category.toLowerCase() === categoryName.toLowerCase()
  );
}

export async function getRelatedProducts(product, limit = 4) {
  await delay();
  if (!product) return [];
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = products.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export async function getAllBrands() {
  await delay();
  return [...new Set(products.map((p) => p.brand))].sort();
}

export async function getCategoryNames() {
  await delay();
  return productCategories.map((c) => c.name);
}

export async function getProductSlugs() {
  await delay();
  return products.map((p) => ({ slug: p.slug }));
}
