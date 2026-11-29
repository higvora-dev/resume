# Ahmed Salah Bube — Portfolio

Source of my personal portfolio and resume site.

## Recent work

Dugsora — multi-tenant School ERP SaaS for the Somali market. Project manager for a team of six developers. Stack: CodeIgniter 3 (HMVC), MySQL, React 18, Tailwind CSS.

Built a JWT-authenticated REST API and a React student and parent portal with PWA support and a bilingual Somali and English interface; integrated Hormuud SMS and built a bulk Excel import system with versioned templates and auto-generated admission numbers.

Tuned the live server (OPcache, database indexing, session cleanup), cutting API response times and page load times by ~40%.

Higvora — Frappe-based real estate and utility management system. Tech Lead and pull-request reviewer for a three-person team; produced the architecture documentation, including the ERD.

## Stack

React 19 + TypeScript, TanStack Start / Router, Tailwind CSS v4, Vite, Vitest.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

| Script          | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Production build                 |
| `npm run lint`  | ESLint                           |
| `npm test`      | Vitest (single run)              |
| `npm run format`| Prettier over the whole repo     |

## Production build

`npm run build` writes the whole site to **`.output/public/`** — prerendered
`index.html`, hashed assets, `robots.txt`, `resume.pdf` and `.htaccess`. It is a
build artifact and is gitignored; don't commit it.

There is no server to run. Upload the **contents** of `.output/public/` to the
web root (`public_html/`, `htdocs/`) — not the folder itself:

```sh
npm run build
# then e.g.
rsync -av --delete .output/public/ user@host:/home/user/public_html/
```

Two things to keep in mind:

- **Deploy at a domain root.** Assets are referenced as `/assets/...`, so a
  subfolder like `example.com/portfolio/` will 404 on CSS and JS. For a
  subfolder, set Vite's `base` to that path and rebuild.
- **`.htaccess` is what makes deep links work** — it rewrites unknown paths to
  `index.html` so a refresh doesn't 404 from Apache. It also sets long cache
  headers on hashed assets and `no-cache` on HTML. Make sure your host copies
  dotfiles (plain FTP clients often hide them).

### Environment

The "Ask about my work" section needs an endpoint, since a static site has no
backend of its own. Set `VITE_ASK_ENDPOINT` at build time to a URL that accepts
`POST {"question": "..."}` and replies with `{"answer": "..."}` or
`{"error": "..."}`. While it is unset the form reports that AI is not
configured. `VITE_*` values are baked into the bundle at build time, so put the
provider API key behind that endpoint — never in this repo.

