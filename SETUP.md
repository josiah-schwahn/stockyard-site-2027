# Going live: GitHub → Cloudflare → Keystatic → Bunny → Kit

Plain steps, in order. Anything in a grey box gets pasted into Terminal (Applications → Utilities → Terminal). Tip: you can drag a folder from Finder into Terminal to paste its path.

---

## 1. Put the code on GitHub (10 min)

1. Make a free account at https://github.com/signup (skip if you have one).
2. Create an empty **private** repository named `stockyard-site`: https://github.com/new (do not add a README).
3. Install the GitHub command-line helper and log in (one time):
   ```
   brew install gh && gh auth login
   ```
   (No Homebrew? Install it first from https://brew.sh.) Choose GitHub.com → HTTPS → "Login with a web browser".
4. Unzip `stockyard-site.zip` into your Website folder, then:
   ```
   cd ~/Website/stockyard-site
   git init -b main
   git add -A
   git commit -m "Stockyard site: Astro rebuild"
   git remote add origin https://github.com/YOUR-GITHUB-NAME/stockyard-site.git
   git push -u origin main
   ```
   Replace `YOUR-GITHUB-NAME`. Then tell Claude the repo URL so it can keep working in the repo directly.

## 2. Bring the Webflow thumbnails in (5 min)

You already downloaded them to `~/Website/webflow/assets`. Run:
```
cd ~/Website/stockyard-site
npm install
npm run import-thumbs -- ~/Website/webflow/assets
git add -A && git commit -m "Add project thumbnails" && git push
```
Until this runs, the site shows the old Webflow-hosted thumbnails, which break once Webflow is cancelled.

## 3. Host on Cloudflare (10 min)

1. Sign up / log in: https://dash.cloudflare.com/sign-up
2. **Compute → Workers & Pages → Create application → Import a repository** → connect GitHub → pick `stockyard-site`.
3. Settings:
   - Build command: `npx cf build`
   - Deploy command: `npx cf deploy --prebuilt`
4. **Save and Deploy.** You get a preview URL like `stockyard-site.<you>.workers.dev`. Every push to `main` redeploys.
5. In **Settings → Variables and secrets**, add (Type: Secret) the three Keystatic values from step 4 below.

### Domain (do this last, when you're happy with the preview)
- Add `stockyardvfx.com` to Cloudflare (Websites → Add a site → Free plan) and switch your registrar's nameservers to the two Cloudflare gives you.
- Workers & Pages → stockyard-site → Settings → Domains & Routes → Add → Custom domain → `stockyardvfx.com` and `www.stockyardvfx.com`.
- Keep Webflow running until the new domain shows the new site, then cancel the Webflow site plan.
- **Leave AI crawlers allowed**: Security → Bots / AI Crawl Control → make sure "Block AI bots" is **off**, or ChatGPT / Claude / Perplexity can't read the site.
- **Adobe Fonts**: the "mundial" font comes from your Adobe kit `lza0axc`. At https://fonts.adobe.com/my_fonts#web_projects-section add the `*.workers.dev` preview domain (stockyardvfx.com should already be listed).

## 4. Turn on the content editor (Keystatic, 10 min)

Keystatic saves edits straight to GitHub, which triggers a redeploy (about 1 minute).

1. Go to https://github.com/settings/apps/new
   - Name: `Stockyard Keystatic`
   - Homepage URL: `https://stockyardvfx.com`
   - Callback URLs (add both):
     `https://stockyardvfx.com/api/keystatic/github/oauth/callback`
     `https://stockyard-site.<you>.workers.dev/api/keystatic/github/oauth/callback`
   - Untick **Webhook → Active**
   - Repository permissions: **Contents: Read and write**, **Metadata: Read-only**, **Pull requests: Read-only**
   - "Where can this app be installed": Only on this account → **Create**
2. On the app page: copy the **Client ID**, click **Generate a new client secret** and copy it. Note the app's URL name (the slug, e.g. `stockyard-keystatic`).
3. Left menu **Install App** → install on the `stockyard-site` repo only.
4. In Cloudflare (step 3.5) add secrets:
   - `KEYSTATIC_GITHUB_CLIENT_ID` = Client ID
   - `KEYSTATIC_GITHUB_CLIENT_SECRET` = client secret
   - `KEYSTATIC_SECRET` = any long random string (paste the output of `openssl rand -hex 32`)
5. Send Claude your GitHub username and the app slug; Claude sets `repo` and the app slug in `keystatic.config.ts`.
6. Edit content at `https://stockyardvfx.com/keystatic` (sign in with GitHub).

## 5. Video on Bunny Stream

1. https://dash.bunny.net → Stream → Add Video Library (name it "Stockyard"). Copy the **Library ID**.
2. Upload each project's web master (see the "Web encode specs" tab in the inventory sheet).
3. For each video, copy its **Video ID** into that project's "Bunny Stream video ID" in Keystatic. Put the Library ID in Keystatic → Site settings.
4. Optional: Stream → Security → add `stockyardvfx.com` to allowed referrers so the player only plays on your site.

Until a project has a Bunny ID, its page falls back to the Vimeo embed.

## 6. Newsletter on Kit

1. https://app.kit.com → Grow → Landing Pages & Forms → Create → Form (inline).
2. Publish → Embed → HTML. Copy the `action="https://app.kit.com/forms/XXXXXXX/subscriptions"` URL.
3. Paste it into Keystatic → Site settings → "Kit form action URL". The footer signup goes live on the next deploy.
