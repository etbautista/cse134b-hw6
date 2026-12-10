import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/collections/projects" }),
    schema: z.object({
        id: z.string(),
        title: z.string(),
        summary: z.string(),
        roles: z.array(z.string()),
        technologies: z.array(z.string()),
        date: z.string()
            .regex(/^\d{4}-\d{2}$/, "Use the format YYYY-MM")
            .transform((value) => new Date(`${value}-01T00:00:00Z`)),
        links: z.string().url().optional(),
        img: z.string().optional(),
    }),
});

export const collections = { projects };
