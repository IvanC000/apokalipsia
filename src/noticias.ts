import { getCollection } from "astro:content";

export async function ultimasNoticias(categoria?: string) {
  const todas = await getCollection("noticias", ({ data }) => !categoria || data.categoria === categoria);
  return todas
    .map(({ data }) => data)
    .sort((a, b) => b.fecha.getTime() - a.fecha.getTime())
    .slice(0, 150);
}
