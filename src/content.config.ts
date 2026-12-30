import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Shared facts of an artist: src/content/artists/<folder>/artist.yaml
const artists = defineCollection({
    loader: glob({
        base: './src/content/artists',
        pattern: '*/artist.yaml',
        generateId: ({ entry }) => entry.split('/')[0], // folder name = page address
    }),
    schema: ({ image }) =>
        z.object({
            name: z.string(),
            photo: image(),
            featured: z.boolean().default(false),
            shows: z.array(
                z.object({
                    date: z.coerce.date(),
                    time: z.string().regex(/^\d{2}:\d{2}$/),
                    stage: z.string(),
                }),
            ).min(1),
            youtube: z.string().optional(),
            links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
        }),
});

// Biographies: src/content/artists/<folder>/<language>.md
const bios = defineCollection({
    loader: glob({
        base: './src/content/artists',
        pattern: '*/*.md',
        generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    }),
});

// News: src/content/news/<language>/<file>.md
const news = defineCollection({
    loader: glob({
        base: './src/content/news',
        pattern: '*/*.md',
        generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    }),
    schema: z.object({ title: z.string(), date: z.coerce.date(), summary: z.string().optional() }),
});
const about = defineCollection({
    loader: glob({ base: './src/content/about', pattern: '*/*.md', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
    schema: ({ image }) => z.object({ title: z.string(), image: image(), order: z.number() }),
});

const info = defineCollection({
    loader: glob({ base: './src/content/info', pattern: '*/*.md', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
    schema: z.object({ title: z.string(), order: z.number(), tickets: z.boolean().default(false) }),
});

const partners = defineCollection({
    loader: file('./src/content/partners.yaml'),
    schema: ({ image }) =>
        z.object({
            name: z.string(),
            url: z.url(),
            order: z.number(),
            logo: image(),
            logoDark: image().optional(),
        }),
});

export const collections = { artists, bios, news, partners, about, info };
