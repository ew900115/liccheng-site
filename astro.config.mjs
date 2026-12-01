import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project sites are served from /<repository-name>/.
// User/organization sites (<owner>.github.io) are served from /.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const owner = process.env.GITHUB_REPOSITORY?.split('/')[0];
const isProjectPage = process.env.GITHUB_ACTIONS === 'true'
  && repository
  && repository !== `${owner}.github.io`;

// Canonical origin used for sitemap, canonical URLs and Open Graph tags.
// Override with SITE_URL when a custom domain is connected.
const site = process.env.SITE_URL
  ?? (owner ? `https://${owner}.github.io` : 'https://ew900115.github.io');

export default defineConfig({
  site,
  base: isProjectPage ? `/${repository}` : '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
