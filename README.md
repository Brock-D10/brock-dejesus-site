# brock-dejesus-site

My personal site: projects, write-ups, and resume. Built with [Astro](https://astro.build).

## Run it on your computer

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev
```

Open http://localhost:4321. Draft posts show while you run `npm run dev`, and stay hidden on the live site.

## Where things live

| What | File |
| --- | --- |
| Home page (name, intro, stats) | `src/pages/index.astro` |
| Projects (one file each) | `src/content/projects/*.md` |
| Blog posts (one file each) | `src/content/posts/*.md` |
| Resume PDF | `public/resume.pdf` (replace it with your newest one) |
| Colors and fonts | `src/styles/global.css` |
| Header and footer links | `src/layouts/Base.astro` |

## Write a new post

1. Copy one of the files in `src/content/posts/` and rename it (the file name becomes the URL, e.g. `my-post.md` → `/writing/my-post/`).
2. Edit the title, summary, date and tags at the top.
3. Write the post in Markdown below the `---` line.
4. Set `draft: false` when it's ready to go live.

Three draft outlines are already there: the Red vs. Blue recap, the Limerick RAMCAP assessment, and a TryHackMe walkthrough.

## Put it online (free)

1. Create a new repository on GitHub (e.g. `Brock-D10/brock-dejesus-site`) and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "First version of my site"
   git branch -M main
   git remote add origin https://github.com/Brock-D10/brock-dejesus-site.git
   git push -u origin main
   ```
2. Go to https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, and pick the repo.
3. Choose the **Astro** framework preset (build command `npm run build`, output folder `dist`) and deploy.
4. Your site goes live at `https://<project-name>.pages.dev`. Every time you push to GitHub, it rebuilds automatically.

### Custom domain (optional, about $10/year)

Buy a domain (e.g. `brockdejesus.com`) through Cloudflare Registrar, then in your Pages project go to **Custom domains** → **Set up a domain**. Update `site` in `astro.config.mjs` to match.
