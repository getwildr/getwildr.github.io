import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro:schema";

const langSchema = z.enum(["fr", "en"]);

const faq = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/faq" }),
  schema: z.object({
    lang: langSchema,
    order: z.number(),
    question: z.string(),
  }),
});

const causes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/causes" }),
  schema: z.object({
    lang: langSchema,
    order: z.number(),
    title: z.string(),
    theme: z.string(),
    description: z.string(),
    status: z.string(),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
    proofLink: z.string().url().optional(),
    proofLabel: z.string().optional(),
  }),
});

export const collections = { faq, causes };
