import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { ultimasNoticias } from "../noticias";

export async function GET(context: APIContext) {
  const noticias = await ultimasNoticias();
  return rss({
    title: "Apokalipsia",
    description: "Las noticias de inteligencia artificial, en español",
    site: context.site!,
    items: noticias.slice(0, 50).map((n) => ({
      title: n.titulo,
      description: `${n.resumen} (${n.medio})`,
      link: n.url,
      pubDate: n.fecha,
    })),
  });
}
