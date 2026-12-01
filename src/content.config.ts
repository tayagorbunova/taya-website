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

export const collections = { resume };
