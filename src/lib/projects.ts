import { getCollection, type CollectionEntry } from 'astro:content';

export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => {
    const ao = a.data.order ?? 9999, bo = b.data.order ?? 9999;
    if (ao !== bo) return ao - bo;
    return (b.data.year ?? 0) - (a.data.year ?? 0);
  });
}
