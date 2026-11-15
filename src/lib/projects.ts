// Loads projects from the content collection and provides the helpers pages use
// to list them, decide which get their own page, and build links.

import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

// Stops a production build if a published project still has a TODO in it.
function checkFinished(project: Project) {
  const text = JSON.stringify(project.data) + '\n' + (project.body ?? '');
  if (/\bTODO\b/.test(text)) {
    throw new Error(`Project "${project.id}" still has a TODO. Finish it or set draft: true.`);
  }
}

// Returns all projects sorted by `order`. Drafts are included in dev only.
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  if (import.meta.env.PROD) projects.forEach(checkFinished);
  return projects.sort((first, second) => first.data.order - second.data.order);
}

// A project gets its own page only if its Markdown body has text.
// Otherwise it is just a line in the "More projects" list.
export function hasPage(project: Project): boolean {
  return (project.body ?? '').trim().length > 0;
}

// Builds an internal link that respects the `base` setting in astro.config.mjs.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
