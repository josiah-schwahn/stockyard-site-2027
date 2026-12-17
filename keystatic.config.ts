import { config, fields, collection, singleton } from '@keystatic/core';

/**
 * Stockyard content hub.
 * One "Project" entry drives: the /work grid, the /work/<slug> page, home case studies,
 * the EPK category views, and the social / newsletter post kit for that project.
 *
 * Storage: GitHub (josiah-schwahn/stockyard-site-2027). Edits made at /keystatic are commits to main.
 */
const repo = (import.meta.env.PUBLIC_KEYSTATIC_REPO || 'josiah-schwahn/stockyard-site-2027') as `${string}/${string}`;

export const DISCIPLINES = [
  { label: 'CG / 3D', value: 'cg' },
  { label: 'VFX', value: 'vfx' },
  { label: 'GFX / Motion', value: 'gfx' },
  { label: 'Post', value: 'post' },
  { label: 'Clean up', value: 'cleanup' },
  { label: 'Design', value: 'design' },
  { label: 'Animation', value: 'animation' },
  { label: 'On-set supervision', value: 'onset' },
] as const;

export const PROJECT_TYPES = [
  { label: 'Commercial', value: 'commercial' },
  { label: 'Brand film', value: 'brand' },
  { label: 'Sports', value: 'sports' },
  { label: 'Film / narrative', value: 'film' },
  { label: 'Music / live', value: 'music' },
  { label: 'Studio reel', value: 'reel' },
] as const;

export default config({
  storage: repo ? { kind: 'github', repo } : { kind: 'local' },
  ui: {
    brand: { name: 'Stockyard' },
    navigation: { Work: ['projects'], Site: ['settings'] },
  },
  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { contentField: 'caseStudy' },
      entryLayout: 'content',
      columns: ['brand', 'year'],
      schema: {
        title: fields.slug({
          name: { label: 'Project title', validation: { isRequired: true } },
          slug: { label: 'URL slug', description: 'Keep the old Webflow slug so links keep working.' },
        }),
        brand: fields.text({ label: 'Brand', validation: { isRequired: true } }),
        client: fields.text({ label: 'Client / agency (as credited)', description: 'Production company or agency we worked for. Leave blank if direct to brand.' }),
        year: fields.integer({ label: 'Year', validation: { min: 2015, max: 2100 } }),
        disciplines: fields.multiselect({ label: 'Disciplines (filters + EPK categories)', options: [...DISCIPLINES], defaultValue: [] }),
        type: fields.select({ label: 'Project type', options: [...PROJECT_TYPES], defaultValue: 'commercial' }),
        summary: fields.text({ label: 'Short description', description: '1–2 sentences. Used on the card, the page intro, meta description and AI-search summaries.', multiline: true, validation: { length: { max: 320 } } }),
        epkSummary: fields.text({ label: 'Client-facing summary (EPK, optional)', description: 'Pitch-style line for the EPK. Falls back to the short description.', multiline: true, validation: { length: { max: 320 } } }),
        brandLogo: fields.image({ label: 'Brand logo (white, SVG or PNG)', directory: 'src/assets/projects', publicPath: '../../assets/projects/' }),
        thumbnail: fields.image({ label: 'Thumbnail (16:9)', directory: 'src/assets/projects', publicPath: '../../assets/projects/' }),
        thumbnailAlt: fields.text({ label: 'Thumbnail alt text', description: 'Describe the frame for screen readers and image search.' }),
        stills: fields.array(
          fields.object({
            image: fields.image({ label: 'Still', directory: 'src/assets/projects', publicPath: '../../assets/projects/' }),
            alt: fields.text({ label: 'Alt text' }),
          }),
          { label: 'Stills / breakdown frames', itemLabel: (p) => p.fields.alt.value || 'Still' }
        ),
        video: fields.object(
          {
            bunnyVideoId: fields.text({ label: 'Bunny Stream video ID', description: 'Preferred. From Bunny Stream > Library > Video. Plays in the Stockyard player (needs the Bunny CDN hostname in Site settings).' }),
            src: fields.text({ label: 'Direct video URL (optional)', description: 'An .m3u8 (HLS) or .mp4 URL. Overrides the Bunny ID. Leave empty normally.' }),
            vimeoId: fields.text({ label: 'Vimeo ID (legacy fallback)', description: 'Used only until the video is on Bunny.' }),
            durationSeconds: fields.integer({ label: 'Duration (seconds)', description: 'For Google video results.' }),
          },
          { label: 'Video' }
        ),
        credits: fields.array(
          fields.object({ role: fields.text({ label: 'Role' }), name: fields.text({ label: 'Name' }) }),
          { label: 'Credits', itemLabel: (p) => `${p.fields.role.value}: ${p.fields.name.value}` }
        ),
        cardImage: fields.image({ label: 'Home case-study card (4:5, optional)', directory: 'src/assets/projects', publicPath: '../../assets/projects/' }),
        featured: fields.checkbox({ label: 'Feature on home page (case studies)', defaultValue: false }),
        order: fields.integer({ label: 'Sort order', description: 'Lower shows first. Leave blank to sort by year.' }),
        draft: fields.checkbox({ label: 'Hide from site (draft)', defaultValue: false }),
        legacyThumbnailUrl: fields.url({ label: 'Old Webflow thumbnail URL (migration only)', description: 'Shown until a real thumbnail is uploaded above. Delete once Webflow is cancelled.' }),
        seoTitle: fields.text({ label: 'SEO title override' }),
        social: fields.object(
          {
            instagramCaption: fields.text({ label: 'Instagram caption', multiline: true }),
            linkedinPost: fields.text({ label: 'LinkedIn post', multiline: true }),
            newsletterBlurb: fields.text({ label: 'Newsletter blurb (Hitching Post)', multiline: true }),
            hashtags: fields.text({ label: 'Hashtags' }),
          },
          { label: 'Post kit (social + newsletter)' }
        ),
        caseStudy: fields.markdoc({ label: 'Case study (optional long form)', extension: 'mdoc' }),
      },
    }),
  },
  singletons: {
    settings: singleton({
      label: 'Site settings',
      path: 'src/content/settings/site',
      format: 'json',
      schema: {
        showreelBunnyId: fields.text({ label: 'Main showreel – Bunny video ID' }),
        showreelVimeoId: fields.text({ label: 'Main showreel – Vimeo ID (fallback)', defaultValue: '1157343974' }),
        bunnyLibraryId: fields.text({ label: 'Bunny Stream library ID' }),
        bunnyCdnHostname: fields.text({ label: 'Bunny Stream CDN hostname', description: 'Bunny Stream > Library > API > CDN Hostname, e.g. vz-xxxxxxxx-xxx.b-cdn.net. Used by the Stockyard player.' }),
        newsletterAction: fields.url({ label: 'Kit form action URL', description: 'Kit > Grow > Landing pages & forms > your form > Embed > HTML. Copy the form "action" URL.' }),
      },
    }),
  },
});
