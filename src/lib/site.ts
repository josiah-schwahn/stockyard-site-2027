// Single source of truth for studio facts used in SEO, JSON-LD and llms.txt.
export const SITE = {
  name: 'Stockyard Studios',
  shortName: 'Stockyard',
  legalName: 'Stockyard Studios LLC',
  url: 'https://stockyardvfx.com',
  tagline: 'Boutique VFX, CGI and animation studio in Bozeman, Montana',
  description:
    'Stockyard Studios is a boutique visual effects, CGI, animation and design studio in Bozeman, Montana. We create VFX, 3D/CG product films, motion graphics and post for brands, agencies and production companies across the United States.',
  email: 'studio@stockyardvfx.com',
  locality: 'Bozeman',
  region: 'MT',
  regionName: 'Montana',
  country: 'US',
  geo: { lat: 45.677, lng: -111.0429 },
  areaServed: ['Montana', 'United States'],
  socials: {
    instagram: 'https://www.instagram.com/stockyardvfx/',
    linkedin: 'https://www.linkedin.com/company/stockyard-studios-llc/',
  },
  services: [
    'Visual effects (VFX) and compositing',
    'CG / 3D product visualization',
    'Animation and motion design',
    'On-set VFX supervision',
    'Clean up, roto and plate integration',
    'Post-production: edit, color, sound',
    'Graphic design and creative development',
  ],
  // TODO: add Mission Ranch's website URL for the partner link + schema.
  partner: { name: 'Mission Ranch', url: '' },
};

export const DISCIPLINE_LABELS: Record<string, string> = {
  cg: 'CG', vfx: 'VFX', gfx: 'GFX', post: 'POST', cleanup: 'CLEAN UP',
  design: 'DESIGN', animation: 'ANIMATION', onset: 'ON-SET',
};
