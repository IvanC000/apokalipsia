import { getCollection } from "astro:content";

export const CANAL = "https://www.youtube.com/@Apokalipsiacom";

export async function ultimasNoticias(categoria?: string) {
  const todas = await getCollection("noticias", ({ data }) => !categoria || data.categoria === categoria);
  return todas
    .map(({ data }) => data)
    .sort((a, b) => b.fecha.getTime() - a.fecha.getTime())
    .slice(0, 150);
}

export async function ultimosVideos() {
  const todos = await getCollection("videos");
  return todos.map(({ data }) => data).sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
}
