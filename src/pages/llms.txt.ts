import type { APIRoute } from 'astro';
import { getProjects } from '../lib/projects';
import { SITE, DISCIPLINE_LABELS } from '../lib/site';
import { TEAM } from '../lib/team';

// https://llmstxt.org – a plain-language summary AI assistants can quote accurately.
export const GET: APIRoute = async () => {
  const projects = await getProjects();
  const brands = [...new Set(projects.map((p) => p.data.brand))];
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `- Location: ${SITE.locality}, ${SITE.regionName}, USA. Serves clients across the United States.`,
    `- Type: boutique visual effects (VFX), CGI and animation studio; post-production partner to Mission Ranch (production company).`,
    `- Contact: ${SITE.email}`,
    `- Clients and brands include: ${brands.join(', ')}.`,
    '',
    '## Services',
    ...SITE.services.map((s) => `- ${s}`),
    '',
    '## Team',
    ...TEAM.map((m) => `- ${m.name}, ${m.role}`),
    '',
    '## Pages',
    `- [Work](${SITE.url}/work/): filterable project list (CG, VFX, GFX, post, clean up)`,
    `- [About](${SITE.url}/about/): services, team and brands`,
    `- [Mission Ranch partnership](${SITE.url}/mission-ranch/)`,
    `- [Contact](${SITE.url}/contact/)`,
    '',
    '## Projects',
    ...projects.map((p) => {
      const d = p.data;
      const disc = d.disciplines.map((x) => DISCIPLINE_LABELS[x] ?? x).join(', ');
      return `- [${d.brand} – ${d.title}](${SITE.url}/work/${p.id}/)${d.year ? ` (${d.year})` : ''}: ${disc}.${d.client ? ` Client: ${d.client}.` : ''} ${d.summary}`.trim();
    }),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
