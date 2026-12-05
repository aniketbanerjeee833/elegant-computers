import { productCategories, showcaseCategories } from "@/data/categories";

const delay = () => new Promise((r) => setTimeout(r, 0));

export async function getShowcaseCategories() {
  await delay();
  return showcaseCategories;
}

export async function getProductCategories() {
  await delay();
  return productCategories;
}
