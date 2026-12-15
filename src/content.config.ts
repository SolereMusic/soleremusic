import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(), // Tri du plus récent au plus ancien
    categories: z.array(z.string()).default([]),
    cover: z.string().optional(), // Ex: "/images/works/piece.webp"
    description: z.string().optional(), // Courte description / chapô de la fiche
    duration: z.string().optional(), // Ex: "14'"
    premiereDate: z.string().optional(), // Ex: "Novembre 2026"
    premiereVenue: z.string().optional(), // Lieu de création
    instrumentation: z.string(), // Effectif instrumental
    performers: z.string().optional(), // Interprètes / création
    commission: z.string().optional(), // Commande
    scoreUrl: z.string().optional(), // Lien ou chemin vers la partition PDF
    audioEmbedUrl: z.string().optional(), // URL embed SoundCloud / Bandcamp
    audioFileUrl: z.string().optional(), // Lien audio externe (Drive / hébergement)
    videoEmbedUrl: z.string().optional(), // URL embed YouTube / Vimeo
    featured: z.boolean().default(false),
  }),
});

const releases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/releases' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['Album', 'EP', 'Single']),
    releaseDate: z.coerce.date(),
    cover: z.string(), // Ex: "/images/releases/pochette.webp"
    description: z.string().optional(), // Texte court sous le titre / sur la fiche
    label: z.string().optional(),
    links: z.object({
      spotify: z.string().optional(),
      appleMusic: z.string().optional(),
      deezer: z.string().optional(),
      bandcamp: z.string().optional(),
      soundcloud: z.string().optional(),
      youtube: z.string().optional(),
    }).optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { works, releases };