# Discover PH

A multi-page Philippine tourism website built for an academic project. It presents Lonely Planet destination writing in an original travel-editorial layout covering Home, About PH, Places, and Credits.

The site is static, requires no environment variables, and is ready for Vercel.

## Local setup

Prerequisites: Node.js 20 or newer, and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build locally |

## Vercel deployment

1. Push this project to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Leave the framework preset as Next.js.
4. Deploy. No environment variables or secrets are required.

Optional: set `NEXT_PUBLIC_SITE_URL` to the production domain if you want canonical URLs and the sitemap to use a specific origin. Vercel otherwise uses its own project URL.

## Content attribution

Introductory essays and destination descriptions are reproduced from [Lonely Planet’s Philippines page](https://www.lonelyplanet.com/philippines/) for academic use. They are not original student writing. The site does not claim authorship of that material and is not affiliated with Lonely Planet.

## Image credits

Photographs come from Wikimedia Commons under licenses that permit reuse with attribution (Creative Commons or public domain). Creator names, licenses, and file-page links are stored in `data/site-content.ts` and displayed on `/credits`.

The Discover PH sun-and-island mark, woven background, and contour ornaments are original graphics created for this project.

## Project structure

- `app/` — App Router pages, metadata, sitemap, and robots
- `components/` — header, footer, cards, filters, and other UI
- `data/site-content.ts` — required copy, destinations, and image attributions
- `public/icons/` — original SVG mark
