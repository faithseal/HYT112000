# holytechai-web

A production-ready Next.js 14 application for HolyTech AI, designed with the App Router, TypeScript, Tailwind CSS, and an accessible dark theme. The site introduces core ministry-focused offerings—blog, tools, ethics, about, and podcast—in a cohesive layout with reusable navigation, sticky header, and conversion-ready footer.

## Tech stack

- [Next.js 14](https://nextjs.org/docs) with the App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) with the `@tailwindcss/typography` plugin
- [ESLint](https://eslint.org/) (Airbnb + Next.js rules) and [Prettier](https://prettier.io/) formatting
- [Husky](https://typicode.github.io/husky) + [lint-staged](https://github.com/okonet/lint-staged) for pre-commit quality checks
- Ready-to-deploy [Vercel](https://vercel.com) configuration via `vercel.json`

## Getting started

### Prerequisites

- Node.js >= 18.17.0 (v20 LTS recommended)
- npm >= 9

Install dependencies:

```bash
npm install
```

### Local development

```bash
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000). Hot reloading is enabled by default.

### Linting and formatting

```bash
npm run lint      # ESLint with Airbnb + Next.js rules
npm run format    # Prettier check (no files modified)
npm run format:write  # Prettier write
```

> Husky automatically runs `lint-staged` (Prettier + ESLint on staged files) during every `git commit`.

### Build and production preview

```bash
npm run build
npm run start
```

`npm run build` must pass before deploying. `npm run start` serves the production build at [http://localhost:3000](http://localhost:3000).

## Deployment

Deploy using Vercel:

1. Push your branch to GitHub.
2. In Vercel, import the repository and select the root directory.
3. Use the defaults—install command `npm install`, build command `npm run build`, and output `.next` (all defined in `vercel.json`).
4. Preview deployments will receive the `NEXT_PUBLIC_SITE_URL=https://holytechai-web-preview.vercel.app` environment variable; production inherits `NEXT_PUBLIC_APP_NAME=HolyTech AI`.

Once deployment succeeds, a preview URL will present the full site (navigation, sticky header, responsive layout, and email capture footer).

## Project structure

```
app/              # App Router routes (/, /blog, /tools, /ethics, /about, /podcast)
components/       # Shared UI components (header, footer, hero, forms)
lib/              # Utilities
public/           # Static assets (Next.js default)
```

Feel free to adapt the content structure or integrate data sources as your product evolves.
