# Backend contract (shared FastAPI)

The website stores no posts and no users. It calls these endpoints on the shared backend (`API_BASE_URL`). Posts live in PostgreSQL, owned by the backend (schema and migrations belong to the backend repo).

**These endpoints are the contract this frontend was built against. Adapt the backend, or adapt `src/lib/api/*`, `src/lib/blog.ts` and `src/app/api/admin/*` to what already exists.**

## Auth (existing accounts, no second user system)
- `POST {API_LOGIN_PATH}` (default `/auth/login`). `API_AUTH_MODE=json`: body `{email, password}`; `form`: OAuth2 password form (`username`, `password`). Response: `{ "access_token": "..." }`.
- The website stores the token in an httpOnly cookie and sends `Authorization: Bearer <token>` to `/admin/blog/*`.
- The backend MUST verify the token and an admin/editor role on every `/admin/blog/*` call (401 = not signed in, 403 = no permission). The website's checks are only UX.

## Public (no auth)
- `GET /blog/posts?limit=100` -> `{ "items": Post[], "total": n }` (published only, but the site also filters `status === "published"`)
- Post: see below. Cached by the site (tag `blog`, 5 min) and refreshed on publish.

## Admin (Bearer token, role admin/editor)
- `GET /admin/blog/posts?limit=200` -> `{ items, total }` (drafts included)
- `GET /admin/blog/posts/{id}` -> Post
- `POST /admin/blog/posts` body = Post payload -> created Post
- `PUT /admin/blog/posts/{id}` body = Post payload -> updated Post
- `DELETE /admin/blog/posts/{id}` -> 204

```json
{
  "id": 1, "slug": "ascii-slug", "status": "draft | published",
  "published_at": "2026-12-04T10:00:00Z", "updated_at": "...",
  "cover_image_url": "https://... | null", "fact_checked": true,
  "translations": { "en": { "title": "", "description": "", "body_markdown": "" }, "tr": { "...": "" } }
}
```
Rules: `slug` unique and ASCII; `en` translation required; set `published_at` when status first becomes `published`; reject publishing when `fact_checked` is false (optional).

## Cache refresh
After publish/unpublish/delete outside the admin panel, call `POST {SITE}/api/revalidate` with header `x-revalidate-secret: $REVALIDATE_SECRET`. Saves made through the admin panel revalidate automatically.

## CORS
Not needed: the browser only talks to the website (`/api/admin/*` proxy); the backend is called server-to-server.
