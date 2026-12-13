// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkCjkFriendly from 'remark-cjk-friendly';
import rehypeFootnotes from './src/lib/rehype-footnotes.mjs';

export default defineConfig({
  // Change this when a custom domain is connected.
  site: 'https://kmk7733.github.io',
  integrations: [sitemap()],
  markdown: {
    // Lets **bold**다 and *기울임*을 work when Korean text follows the closing marker.
    remarkPlugins: [remarkCjkFriendly],
    // Footnotes ([^1]) work on bilingual pages without id clashes.
    rehypePlugins: [rehypeFootnotes],
  },
});
