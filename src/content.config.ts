import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIAS } from "./categorias";

// Si n8n sube un dato incorrecto, la compilación falla y sigue en línea la versión anterior.
const noticias = defineCollection({
  loader: file("src/data/noticias.json"),
  schema: z.object({
    titulo: z.string().min(1),
    resumen: z.string(),
    url: z.string().regex(/^https?:\/\//),
    medio: z.string().min(1),
    idioma: z.enum(["es", "en"]),
    categoria: z.enum(Object.keys(CATEGORIAS) as [string, ...string[]]),
    fecha: z.coerce.date(),
  }),
});

const videos = defineCollection({
  loader: file("src/data/videos.json"),
  schema: z.object({
    id: z.string().regex(/^[\w-]{11}$/),
    titulo: z.string().min(1),
    url: z.string().startsWith("https://www.youtube.com/"),
    fecha: z.coerce.date(),
  }),
});

export const collections = { noticias, videos };
