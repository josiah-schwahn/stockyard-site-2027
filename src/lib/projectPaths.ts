import { getProjects } from './projects';

/** Static paths for project pages (live and /lab): each project with its neighbours and three more to show. */
export async function projectPaths() {
  const projects = await getProjects();
  return projects.map((project, i) => ({
    params: { slug: project.id },
    props: {
      project, i, total: projects.length,
      prev: projects[(i - 1 + projects.length) % projects.length],
      next: projects[(i + 1) % projects.length],
      more: [1, 2, 3].map((k) => ({ p: projects[(i + k) % projects.length], n: (i + k) % projects.length })).filter((m) => m.p.id !== project.id),
    },
  }));
}
