import { getCollection, type CollectionEntry } from 'astro:content';

export async function publicDocs() {
  const entries = await getCollection('docs', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.id.localeCompare(b.id));
}

export function markdownSlug(entry: CollectionEntry<'docs'>) {
  return entry.id === '' ? 'index' : entry.id;
}

export function markdownBody(entry: CollectionEntry<'docs'>) {
  return `# ${entry.data.title}\n\n${entry.body?.trim() ?? ''}\n`;
}
