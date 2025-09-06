# Afilados

A bilingual (ES/EN) platform to search and display knifemaking steel information (composition, descriptions, heat treatment), with user auth (email/password + Google/Facebook), WIP posts with likes/comments, and an admin area for News and Tutorials.

## Tech Stack
- Next.js (App Router) + TypeScript, Tailwind CSS
- Auth: NextAuth (email/password with verification, Google, Facebook)
- DB: PostgreSQL + Prisma ORM
- Search: Meilisearch (name-only) or Postgres trigram fallback
- Cache/Rate Limit: Redis
- Storage/CDN: S3-compatible (Cloudflare R2 or AWS S3) and/or Cloudflare Images/Cloudinary
- i18n: next-intl / Next.js i18n routing (ES default, EN secondary)
- Testing: Vitest + Playwright
- Observability: Sentry, audit logs

## Features
- Steels: localized fields (ES/EN), compositions, heat treatment steps, aliases, sources. Name-only search.
- WIP Posts: CRUD by author, images, tags, likes, comments, moderation/reporting.
- News & Tutorials: draft/review/publish, scheduled publishing, versioning, rich text/media. Editors and Admins can publish.
- Roles: admin, editor, moderator, user. Admin-only CRUD for News/Tutorials content governance.
- Compliance: Consent banner, data export/delete tools.

## Monorepo Layout (initial)
- src/app: Next.js app routes (ES default) and /en subtree
- prisma/: Prisma schema
- .env.example: Required env vars

## Getting Started
1. Copy .env.example to .env.local and fill values.
2. Install deps: npm install
3. Generate Prisma client: npm run prisma:generate
4. Start dev server: npm run dev

## Next Steps
- Implement auth configuration and provider setup.
- Build Prisma migrations for initial schema and seed roles.
- Implement steels modules (pages, API) and data importers; seed common steels with ES/EN.
- Implement WIP posts, comments, likes, and moderation/reporting.
- Implement News/Tutorials admin.
- Add Meilisearch or Postgres trigram search.
- Add image upload to S3-compatible storage + optimization.
- Add testing and Sentry.

## Data Sources (approved)
- Manufacturer datasheets (Böhler-Uddeholm, Crucible, Carpenter, Alleima/Sandvik, Hitachi/YSS)
- Larrin Thomas (Knife Steel Nerds), supplier catalogs
We will store factual data (compositions/temps) and write original descriptions/notes with proper citations.
