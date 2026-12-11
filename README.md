<p align="center">
  <img src="public/icon-192.png" width="96" height="96" alt="Vektor Studio logo" />
</p>

<h1 align="center">Vektor Studio</h1>

<p align="center">
  The website for Vektor Studio, a small web studio that designs and builds custom websites for small businesses, startups and creators.
</p>

<p align="center">
  <a href="https://clickstoggled.github.io/vektor-studio/"><strong>View the live site</strong></a>
</p>

![Vektor Studio](docs/preview.png)

## Pages

| Page | What it does |
| --- | --- |
| Home | Hero over a moving gold mist, the six services dealt in as you scroll, how a project runs, pricing, questions and a closing call to action |
| Services | Each service in detail: new sites, redesigns, landing pages, online shops, AI assistants, care and updates |
| Work | Sample sites for four trades |
| Pricing | Launch, Business and Commerce plans, plus a monthly care plan |
| About | How the studio works and why the logo is a route |
| Contact | A project form that opens the visitor's email app with everything filled in |

## Look

- **Palette:** Ivory and gold. Ivory `#F6F2E9`, ink `#1A1712`, umber `#6E675B`, with a metallic gold finish on the main buttons (`#F3C463` to `#F8A823` to `#FDE0A4`).
- **Type:** Manrope, one family throughout.
- **Logo:** the V route, three connected nodes: where you start, the work, the result. Always one colour, ink on light and ivory on dark.

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui and Radix, React Router, Lucide and Simple Icons.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type check and build to `dist/` |
| `npm run preview` | Serve the built site |
| `npm run lint` | Run Oxlint |

## Where things live

```
src/
  pages/              one file per page
  components/site/    page sections: hero, services deal, plans, FAQ, footer
  components/ui/      shared UI: buttons, animated gradient, card deal
  components/brand/   the V logo
  lib/site.ts         all copy and data: services, plans, prices, email, FAQ
  index.css           colour tokens and the gold button finish
public/               favicon, app icons, share image
```

To change prices, the email address or any copy, edit `src/lib/site.ts`.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

## Still to do

- Connect the contact form to a sending service, so enquiries arrive without the visitor's email app
- Set the care plan's monthly price (in `src/lib/site.ts`) and replace the `hello@vektor.example` address
- Point a custom domain at the site
