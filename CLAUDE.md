# Portfolio_mini: project rules

Personal portfolio of Vaibhav Verma. Live at https://vaaiiibbhav.vercel.app; Vercel deploys from `main`.
Improvement plan (phases 0-4): https://claude.ai/artifact/2NXyKGP4ywCKzJvhuygrBL

## Stack

- Next.js 14.2.4 (App Router), React 18, TypeScript, Tailwind CSS 3
- shadcn/ui in `src/components/ui`, Magic UI in `src/components/magicui`
- npm is the package manager (`package-lock.json`). `pnpm-lock.yaml` is a leftover; don't use it.
- Planned: upgrade to Next.js 16 and React 19 (plan, Phase 3). Until that lands, follow the docs for the installed version in `package.json`, not the latest release.

## Commands

- `npm install`, then `npm run dev` (http://localhost:3000)
- `npm run build`: production build, which also type-checks
- `npm run lint`
- There is no test suite yet. Build and lint are the automated checks.

## Where things live

- `src/data/resume.tsx`: all profile content and the single source of truth. Projects are under `pprojects` (sic); `page.tsx` reads that key.
- `src/app/page.tsx`: home page sections
- `src/app/layout.tsx`: site metadata; `DATA.url` becomes `metadataBase` and `og:url`
- `src/data/blog.ts` and `src/app/blog/`: posts from `content/*.mdx`, rendered as Markdown to HTML. Plain Markdown only, no JSX components.
- `public/`: images served from the site root

## Rules

### Content integrity

- Never invent accomplishments, metrics, dates, employers, links or testimonials. Every number on the site must come from Vaibhav or his published posts. If one is missing, leave a `TODO` and ask.
- Check that every external link resolves before adding it. No `#` placeholders on the live site.
- Keep project descriptions consistent with his posts. For example, OSINT lookups in the FaceID/doorbell project need a human to approve them.
- Don't commit secrets, API keys, `.env` files, a phone number, a home address or ID numbers. Email is the only public contact.

### Making changes

- Plan before anything bigger than a content edit or small fix: list the files you'll touch and the approach, then wait for approval. This applies to every design and architecture change.
- Keep it simple. Add a dependency only with a stated reason. Extend existing components instead of adding abstractions.
- Preserve working behaviour. Remove a feature only when the plan or Vaibhav says to.
- Work on a branch with small, logical commits, and merge after checking the Vercel preview. Never push straight to `main`.

### Design

- Keep the single-column, left-aligned layout.
- Don't add new entrance animations. Any motion must respect `prefers-reduced-motion`.
- Visual identity changes (typeface, colours, card layout) follow Phase 2 of the plan, and only after it's approved.

## Definition of done

1. `npm run lint` and `npm run build` pass.
2. The changed pages load in a browser at 375 px and desktop width, in light and dark themes, with no horizontal scroll and no console errors.
3. Every link you added or changed has been clicked and works.
4. For metadata changes: the rendered `<head>` shows the right `og:url`, `og:image` and title.
5. Your report says what changed, what was tested and what is still unverified.

## Known gotchas

- `node_modules` was installed on Windows and contains the win32 SWC binary. On Linux, WSL or CI, run `npm ci` from a clean folder.
- `.claude/worktrees/` holds a stale copy of `main`. Ignore it; it's due to be deleted.
- After upgrading to Next.js 15 or later, route `params` is a Promise. `src/app/blog/[slug]/page.tsx` must `await params`.
- `../portfolio-tech` is a separate, larger Next.js site with the newest blog posts. Copy content from it, but don't import code from it.
