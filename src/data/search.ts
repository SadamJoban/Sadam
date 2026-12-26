import { mainPages } from '@/data/main-pages';
import { skillPages } from '@/data/skills';
import { withBase } from '@/data/site-path';

export type SearchItem = { title: string; description: string; href: string; category: string };
type Entry = { id: string; data: { title: string; description: string } };

export function buildSearchIndex(projects: Entry[], articles: Entry[]): SearchItem[] {
  const fixed = [
    ...mainPages.map((page) => ({ title: page.title, description: page.description, path: page.path, category: 'Page' })),
    ...skillPages.map((page) => ({ title: page.title, description: page.description, path: page.path, category: 'Skill' })),
  ];
  const dynamic = [
    ...projects.map((entry) => ({ title: entry.data.title, description: entry.data.description, path: `/projects/${entry.id}/`, category: 'Project' })),
    ...articles.map((entry) => ({ title: entry.data.title, description: entry.data.description, path: `/insights/${entry.id}/`, category: 'Insight' })),
  ];
  return [...fixed, ...dynamic].map((item) => ({ ...item, href: withBase(item.path) }));
}
