This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses the [`geist`](https://www.npmjs.com/package/geist) npm package to self-host [Geist Sans and Geist Mono](https://vercel.com/font).

See [CLAUDE.md](./CLAUDE.md) for architecture notes, and `src/lib/site-config.ts` for placeholder values (name, email, booking link) that need to be filled in before launch.

## Page metadata automation

Install the local post-commit hook once with `./scripts/install-page-metadata-hook.sh` from this repository. Commits that change routes, site content, or the site URL launch a BB review using [the metadata maintenance skill](./.agents/skills/page-metadata-maintenance/SKILL.md). The review may edit metadata in the working tree, but it never stages, commits, pushes, or deploys; review and commit those edits separately. Because this runs after a local commit, it does not run on push. Re-run the installer after cloning the repository or switching to a new BB environment.

## PostHog

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` to the project token from PostHog. The example uses the US host; change it to `https://eu.i.posthog.com` if your PostHog project is in the EU. Set the same variables in your hosting provider to enable analytics in production.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
