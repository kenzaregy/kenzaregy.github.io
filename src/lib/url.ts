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
