import { getAllProducts } from "@/services/productService";
import { SITE_URL } from "@/lib/constants";

export default async function sitemap() {
  const products = await getAllProducts();
  const staticRoutes = ["", "/products", "/gaming", "/custom-pc", "/services", "/cctv-installation", "/about", "/contact"].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: route === "" ? 1 : 0.8,
    })
  );
  const productRoutes = products.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));
  return [...staticRoutes, ...productRoutes];
}
