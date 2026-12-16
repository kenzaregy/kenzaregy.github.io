import { getCollection } from 'astro:content';
import site from '../data/site.json';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the configured base (needed for GitHub project sites). */
export function url(path = '/'): string {
  if (!path) return '';
  if (/^([a-z]+:|\/\/|#)/i.test(path)) return path;
  return `${base}/${path.replace(/^\//, '')}`;
}

function normalizeProjectId(ref: string): string {
  return ref
    .trim()
    .replace(/\\/g, '/')
    .replace(/^.*\//, '')
    .replace(/\.md$/i, '');
}

/** Published projects, ordered by site.projectOrder then alphabetically by title. */
export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  const orderList: string[] = Array.isArray(site.projectOrder) ? site.projectOrder : [];
  const rank = new Map<string, number>();
  orderList.forEach((ref, idx) => {
    const id = normalizeProjectId(ref);
    if (id && !rank.has(id)) rank.set(id, idx);
  });

  return projects.sort((a, b) => {
    const ra = rank.get(a.id) ?? Number.MAX_SAFE_INTEGER;
    const rb = rank.get(b.id) ?? Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return a.data.title.localeCompare(b.data.title, 'fr');
  });
}

export type TitleDisplay = 'title' | 'client-title' | 'title-client' | 'client';

/** Format a project's display title according to its titleDisplay setting. */
export function formatProjectTitle(data: {
  title: string;
  client: string;
  titleDisplay?: TitleDisplay;
}): string {
  switch (data.titleDisplay) {
    case 'title':
      return data.title;
    case 'title-client':
      return `${data.title} | ${data.client}`;
    case 'client':
      return data.client;
    case 'client-title':
    default:
      return `${data.client} | ${data.title}`;
  }
}
