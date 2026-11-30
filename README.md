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
