import { getCollection } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the configured base (needed for GitHub project sites). */
export function url(path = '/'): string {
  if (!path) return '';
  if (/^([a-z]+:|\/\/|#)/i.test(path)) return path;
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Published projects, sorted by title. */
export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((a, b) => a.data.title.localeCompare(b.data.title, 'fr'));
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
