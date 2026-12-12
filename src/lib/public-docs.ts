import { getCollection, type CollectionEntry } from 'astro:content';

export async function publicDocs() {
  const entries = await getCollection('docs', ({ id, data }) => id !== '404' && !data.draft);
  return entries.sort((a, b) => a.id.localeCompare(b.id));
}

export function markdownSlug(entry: CollectionEntry<'docs'>) {
  return entry.id === '' ? 'index' : entry.id;
}

export function markdownBody(entry: CollectionEntry<'docs'>) {
  // Source-only image paths are not valid URLs in the published Markdown.
  const body = (entry.body ?? '').replace(
    /^!\[([^\]\r\n]+)\]\((?:\.\.\/)+assets\/screenshots\/[^)\r\n]+\)$/gm,
    '圖示：$1',
  ).trim();
  return `# ${entry.data.title}\n\n${body}\n`;
}
