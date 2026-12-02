import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { LOGOS, type Technology } from "./data/technology-logos";

const text = z.string().min(1);

const entry = z.strictObject({
  places: z.array(z.strictObject({ name: text, site: z.url().optional() })).min(1),
  role: text,
  about: text.optional(),
  dates: text,
});

const job = entry.extend({
  technologies: z.array(z.enum(Object.keys(LOGOS) as [Technology, ...Technology[]])).min(1),
  intro: text.optional(),
  highlights: z.array(text).min(1),
});

const resume = defineCollection({
  loader: glob({ pattern: "resume.yaml", base: "./src/content" }),
  schema: z.strictObject({
    name: text,
    role: text,
    email: z.email(),
    location: text,
    availability: text,
    summary: text,
    expertise: z.array(z.strictObject({ title: text, text })).min(1),
    jobs: z.array(job).min(1),
    education: z.array(entry).min(1),
  }),
});

const townId = z.string().regex(/^[a-z]+(-[a-z]+)*$/);

const town = z.strictObject({
  id: townId,
  name: text,
  region: text.optional(),
  country: text,
  place: z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]),
});

const stop = z.strictObject({ town: townId, text });

const about = defineCollection({
  loader: glob({ pattern: "about.yaml", base: "./src/content" }),
  schema: z
    .strictObject({
      summary: z.array(text).min(1),
      globeTitle: text,
      towns: z.array(town).min(1),
      route: z.array(stop).min(1),
    })
    .refine(({ towns, route }) => route.every(({ town }) => towns.some(({ id }) => id === town)), {
      message: "Every stop on the route must be one of the towns.",
    })
    .refine(({ towns, route }) => towns.every(({ id }) => route.some(({ town }) => town === id)), {
      message: "Every town must be on the route.",
    })
    .refine(({ towns }) => new Set(towns.map(({ id }) => id)).size === towns.length, {
      message: "Two towns can't have the same id.",
    }),
});

export const collections = { about, resume };
