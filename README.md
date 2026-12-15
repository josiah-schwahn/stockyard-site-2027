# Stockyard Studios website

Astro 7 site for stockyardvfx.com, rebuilt from the Webflow export. Hosted on Cloudflare Workers, content edited in Keystatic, video on Bunny Stream, newsletter on Kit.

| What | Where |
| --- | --- |
| Pages | `src/pages/` (home, work, work/[slug], about, contact, mission-ranch, team/ruel-smith, 404, llms.txt) |
| Project content (one file per project) | `src/content/projects/*.mdoc`, edited at `/keystatic` |
| Site settings (showreel, Bunny library, Kit form) | `src/content/settings/site.json` |
| Original Webflow CSS (untouched) | `src/styles/stockyard.css`, `webflow.css`, `normalize.css`, `embeds.css` |
| All new design, fixes and motion | `src/styles/site.css` |
| Behavior (video modal, reveals, filter, newsletter) | `src/scripts/site.ts` |
| Studio facts used for SEO / JSON-LD / llms.txt | `src/lib/site.ts`, `src/lib/team.ts` |
| Old Webflow URL redirects | `public/_redirects` |

## Commands
```
npm install          # once
npm run dev          # local preview at http://localhost:4321
npm run build        # production build
npm run import-thumbs -- ~/Website/webflow/assets   # copy downloaded Webflow thumbnails into projects
```
Deploys happen automatically when you push to GitHub (see SETUP.md).

## One Project entry feeds everything
Each project has: brand, client, year, disciplines (CG / VFX / GFX / Post / Clean up / Design / Animation / On-set), type, summary, thumbnail, stills, Bunny video ID (Vimeo ID only as a temporary fallback), credits, home-page feature flag, and a **post kit** (Instagram caption, LinkedIn post, newsletter blurb, hashtags). The EPK and social tooling read the same files.
