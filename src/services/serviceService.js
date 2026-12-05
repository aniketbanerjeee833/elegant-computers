import { services } from "@/data/services";

const delay = () => new Promise((r) => setTimeout(r, 0));

export async function getAllServices() {
  await delay();
  return services;
}

export async function getServiceBySlug(slug) {
  await delay();
  return services.find((s) => s.slug === slug) || null;
}
