// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeAffiliateLinks from './src/plugins/rehype-affiliate-links.mjs';

export default defineConfig({
  site: 'https://ebikesecurity.co.uk',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Outbound /go/ redirect pages should never be indexed.
      filter: (page) => !page.includes('/go/'),
    }),
  ],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeAffiliateLinks] }),
  },
});
