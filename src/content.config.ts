import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every article is a Markdown file in src/content/articles/.
// "best/..." files are product round-ups; "how-to-choose/..." files are buying guides.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kind: z.enum(['best', 'guide']),
    // Shared key that pairs a "best" page with its "how to choose" guide.
    topic: z.enum(['locks', 'second-locks', 'home-security', 'trackers', 'marking', 'insurance']),
    navTitle: z.string(),
    updated: z.coerce.date(),
    // Insurance pages carry an extra "not advice" notice.
    financial: z.boolean().default(false),
  }),
});

export const collections = { articles };
