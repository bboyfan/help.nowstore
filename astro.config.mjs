import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://help.nowstore.app',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'NOW Store 說明中心',
      description: '了解如何使用 NOW Store 管理商店、商品、訂單及與 AI 協作。',
      locales: {
        root: { label: '繁體中文', lang: 'zh-TW' },
      },
      sidebar: [
        { label: '首頁', slug: '' },
        { label: '商品', items: [{ autogenerate: { directory: 'products' } }] },
        { label: 'AI 協作', items: [{ autogenerate: { directory: 'ai' } }] },
      ],
    }),
  ],
});
