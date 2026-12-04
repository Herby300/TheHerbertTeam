import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Search-result title, used when the headline is too long to fit under 60
    // characters once the site name is appended.
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'Buying',
      'Refinancing',
      'Divorce',
      'VA',
      'Self-Employed',
      'Investing',
      'Austin Market',
      'Rates',
    ]),
    additionalCategories: z
      .array(
        z.enum([
          'Buying',
          'Refinancing',
          'Divorce',
          'VA',
          'Self-Employed',
          'Investing',
          'Austin Market',
          'Rates',
        ])
      )
      .default([]),
    image: z.string().default('/images/blog/placeholder.webp'),
    imageAlt: z.string().default(''),
    author: z.string().default('Jason Herbert'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// City guides for /communities/<slug>/. County hubs live in src/data/counties.ts.
// Facts come from official city, county, school-district or military sites only,
// each listed in `sources` with the date it was checked.
const link = z.object({ name: z.string(), url: z.string().url() });

const communities = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    state: z.enum(['TX', 'CA']),
    // First entry is the primary county; the city is listed on every hub here.
    counties: z.array(z.string()).min(1),
    summary: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    reviewedDate: z.coerce.date(),
    housing: z.string(),
    schoolDistricts: z.array(
      z.object({
        name: z.string(),
        url: z.string().url(),
        boundaryUrl: z.string().url().optional(),
      })
    ),
    schoolNote: z.string().optional(),
    activities: z.array(z.object({ text: z.string(), url: z.string().url().optional() })).default([]),
    military: z.array(z.object({ text: z.string(), url: z.string().url() })).default([]),
    officialCalendars: z.array(link).default([]),
    events: z
      .array(
        z.object({
          title: z.string(),
          start: z.coerce.date(),
          end: z.coerce.date(),
          timezone: z.string(),
          sourceUrl: z.string().url(),
          location: z.string().optional(),
        })
      )
      .default([]),
    financingLinks: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string().url(), accessed: z.coerce.date() })).min(1),
  }),
});

export const collections = { blog, communities };
