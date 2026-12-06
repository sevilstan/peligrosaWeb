# Peligrosa-Web

Official website for [Peligrosa](https://peligrosa.app). Independent from the Telegram bot repository: no bot code, no secrets.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Docker. Languages: English (`/en`) and Turkish (`/tr`).

## Run locally
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_BOT_URL
npm run dev                  # http://localhost:3000
```

## Docker
```bash
docker build --build-arg NEXT_PUBLIC_BOT_URL=https://t.me/your_bot -t peligrosa-web .
docker run -p 3000:3000 peligrosa-web
```
`NEXT_PUBLIC_*` values are baked in at build time, so pass them as build args.

## Editing content
All text lives in `src/messages/en.json` and `src/messages/tr.json`. Keep both files in the same shape.
The copy is a first draft: update it to match what the bot really does.

## Structure
```
src/app/[locale]/   layout (fonts, metadata) and the homepage
src/messages/       translations
src/lib/i18n.ts     locale helpers
src/middleware.ts   redirects / to /en or /tr by browser language
```

## Contributing workflow
Never push to `main`. Create a branch (`feat/...`), push it, open a Pull Request.
Do not commit `.env*` files (only `.env.example`).

## Characters and photos
- Edit names and roles in `src/data/characters.ts` (role per language; leave empty for a "coming soon" label).
- Add photos as `public/characters/<id>.jpg` (also `.jpeg`, `.png`, `.webp`), ids: `defne`, `elena`, `gulbahar`, `lara`, `melehat`, `zeynep`. Portrait 3:4 recommended.
- Missing photos show an elegant placeholder. The first three characters also appear in the 3rd hero slide.
- Photos are read at build time, so rebuild after adding them.

## Placeholders to complete
- Privacy Policy and Terms links in the footer (currently marked "coming soon").
- Social links (none added because no URLs were provided).
- Review `src/messages/*.json` copy for accuracy (free to start, "rare by design", etc.).

## Pages
- `/en`, `/tr` home; `/[locale]/characters/[id]` character pages; `/[locale]/blog` and `/[locale]/blog/[slug]`.
- Character "Start" buttons open `t.me/<bot>?start=<id>` (e.g. `?start=defne`). The bot must handle `/start <id>` to open that character.
- Pricing plans live in `src/data/pricing.ts` (display only, no payments). Empty price shows "Coming soon".

## SEO
Sitemap (`/sitemap.xml`), `robots.txt`, canonical + hreflang per page, Open Graph image, JSON-LD (WebSite, Article).
After deploying: add peligrosa.app to Google Search Console and submit the sitemap.

## Blog and AI content
Posts live in `src/data/posts.ts`. Google does not ban AI-assisted content; it targets mass-produced pages with little value.
Write each post around real product knowledge, fact-check it by hand (including titles and descriptions), and publish few, useful posts rather than many.

## Character discovery
- Catalog: `src/data/characters.ts` (`id`, `slug`, `name`, `description`, `personality`, `tags`, `openingMessage`, `role`, `isActive`; EN/TR kept separate). Swap its source for the backend API later; keep the shape.
- Pages: `/en|tr/characters` (search + filters) and `/en|tr/characters/<slug>`.
- Filters: tags in the same group are alternatives (OR), different groups combine (AND). Logic: `src/lib/characterFilters.ts`.
- Telegram CTA: `https://t.me/Peligrosam_bot?start=char_<id>` (see `src/lib/bot.ts`). The bot must implement `/start char_<id>`.
- All characters must be adults (18+). "Young Adult" always means 18+.
- Content fields are empty until the owner fills them in; empty fields are hidden and untagged characters will not match tag filters.

### Age filter
Each character may have an `age` (18 or older; lower values are ignored). Age ranges are generated from `AGE_EDGES` in `src/data/characters.ts` (default 18-21, 22-25, 26-30, 31-35, 36-45, 46+). Ranges with no characters are disabled. The age filter combines with the category, appearance and personality filters.

## Languages
English is the default; Turkish is optional; Spanish, German and French are prepared but disabled. See `docs/LOCALIZATION.md`.

## Blog and admin
- Public blog reads posts from the shared FastAPI backend (`API_BASE_URL`); without it, the static starter post is shown.
- Admin panel: `/admin` (English UI, noindex, not in the sitemap). Sign in with your existing backend account; the token lives in an httpOnly cookie.
- The website has no user table and no blog database. Endpoint contract: `docs/BACKEND_CONTRACT.md`.
- Markdown is rendered by a small safe renderer (no raw HTML).

## New badge
Set `isNew: true` on a character in `src/data/characters.ts`; it shows a "New" badge on cards and the profile. Remove it when the character is no longer new.

## Analytics
Google Tag Manager is loaded in `src/components/GoogleTagManager.tsx` (container from `NEXT_PUBLIC_GTM_ID`, empty disables it). Telegram buttons carry `data-cta="telegram"` so GTM click triggers can target them. In the EU/UK, load analytics only after the visitor consents (cookie banner).

## Tags
`tags` in `src/data/characters.ts` are ascii ids. Known ids (see `TAG_GROUPS`) are translated and used in filters; any other id still shows (readable fallback) and links to `/characters/tag/<id>`.

See `docs/ANALYTICS.md` for the GTM / GA4 / consent setup and the event list.

## Linting
ESLint 8 + `eslint-config-next` (same minor as Next, `~15.5.29`) with `.eslintrc.json`. Do not run the `next lint` setup wizard again, and do not mix ESLint 9/flat config with this setup. Types live in `src/types/content.ts`; `src/data/*` only holds editable content.
