import { getCollection } from 'astro:content';

// Drafts show while you run `npm run dev` (or when SHOW_DRAFTS=1),
// and are hidden on the live site.
const showDrafts = import.meta.env.DEV || import.meta.env.SHOW_DRAFTS === '1';

export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
