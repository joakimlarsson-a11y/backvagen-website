import { defineCollection, z } from 'astro:content';

const vadIngar = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    kicker: z.string().optional(),
    lede: z.string(),
    order: z.number(),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    heroImageCaption: z.string().optional(),
    booking: z
      .object({
        href: z.string().url(),
        label: z.string(),
        text: z.string().optional(),
      })
      .optional(),
    sidebar: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .optional(),
  }),
});

const faq = defineCollection({
  type: 'content',
  schema: z.object({
    question: z.string(),
    category: z.string(),
    order: z.number(),
  }),
});

const styrelsen = defineCollection({
  type: 'content',
  schema: z.object({
    role: z.string(),
    name: z.string(),
    house: z.string().optional(),
    email: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = {
  'vad-ingar': vadIngar,
  faq,
  styrelsen,
};
