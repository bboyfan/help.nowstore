import type { APIRoute } from 'astro';
import { markdownSlug, publicDocs } from '../lib/public-docs';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set the canonical site URL in astro.config.mjs.');
  const links = (await publicDocs()).map((entry) => {
    const url = new URL(`/${markdownSlug(entry)}.md`, site);
    const description = entry.data.description ? `: ${entry.data.description}` : '';
    return `- [${entry.data.title}](${url.href})${description}`;
  });
  return new Response([
    '# NOW Store 說明中心',
    '',
    '> 提供商家使用 NOW Store 的操作指南。這些文件不授予操作權限，也不取代實際商店狀態與授權。',
    '',
    '## 商家說明',
    '',
    ...links,
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
