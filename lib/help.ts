import { getCollection, type CollectionEntry } from 'astro:content';

export type HelpPage = CollectionEntry<'help'>;
export interface HelpSection {
  id: string;
  title: string;
  description: string;
  pages: HelpPage[];
}

// Sections in the order of sections.yaml, each with its pages by `order`.
export async function helpSections(): Promise<HelpSection[]> {
  const [sections, pages] = await Promise.all([
    getCollection('helpSections'),
    getCollection('help'),
  ]);
  return sections.map((section) => ({
    id: section.id,
    title: section.data.title,
    description: section.data.description,
    pages: pages
      .filter((page) => page.id.startsWith(`${section.id}/`))
      .sort((a, b) => a.data.order - b.data.order),
  }));
}
