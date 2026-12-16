---
name: page-metadata-maintenance
description: Review and maintain page-specific SEO, Open Graph, and Twitter metadata when a website page, its audience or offer, page content, or site URL changes. Use this skill whenever a public route is added or edited, content changes could make a page's title or description inaccurate, or the post-commit metadata hook launches.
---

# Page Metadata Maintenance

Keep each public page's search and social previews accurate as the site changes. The post-commit hook passes the commit to review; distinguish that commit from unrelated, uncommitted work in the checkout.

## Review

1. Read the repository instructions and inspect the target commit's changed paths and diff. Review the current worktree only as context; do not treat unrelated uncommitted edits as part of the commit.
2. For added or changed routes under `src/app`, identify whether each route is public and indexable. Preserve intentional `noindex` behavior and canonicalization, including persona routes.
3. Trace changes in `src/content` to the pages that render that content. Update metadata only when the page's audience, offer, topic, or factual description has changed enough to make its current metadata misleading.
4. Follow the existing Next.js Metadata API patterns. Use `createPageMetadata({ title, description, path })` from `src/lib/page-metadata.ts` for static pages. For dynamic pages, call it from `generateMetadata` using the relevant page data. Preserve intentional route-specific social images and alt text.
5. Keep `siteConfig.siteUrl` in `src/lib/site-config.ts` as the single source for the site origin. When the domain changes, update that value rather than hardcoding a new origin into individual pages.
6. Write titles and descriptions from the page's actual content. Do not invent claims, prices, or facts. Keep Open Graph and Twitter title, description, canonical URL, and image aligned with the route.
7. Make only metadata changes required by the commit. Do not stage, commit, push, deploy, or modify unrelated files. If nothing is wrong, leave the worktree unchanged and report that.

## Verify and report

When edits are needed, run ESLint on the changed files and `npm run build`. If a route can be rendered by the build, inspect its generated `<head>` and confirm its canonical, Open Graph, and Twitter values are route-specific. Surface validation failures; do not claim metadata is correct if verification failed.

Report the routes reviewed, metadata changes made (or that none were needed), and checks run. Leave any edits uncommitted for the user to review.
