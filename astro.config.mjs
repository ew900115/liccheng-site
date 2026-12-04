import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 使用自訂網域 www.lichengind.com，網站位於根目錄，base 固定為 '/'
export default defineConfig({
  site: 'https://www.lichengind.com',
  base: process.env.SITE_BASE || '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
