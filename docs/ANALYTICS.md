# Analytics: Google Tag Manager, GA4 and consent

**Single installation:** Google Tag Manager only (`GTM-MT545HDW`, `src/lib/analytics.ts`). GA4 (`G-1NJE15M5NP`) is a Google tag *inside the GTM container*. The site has no direct GA4/gtag.js install and no second GTM script.

- GTM loads on every public page (`src/app/[locale]/layout.tsx`) and not on `/admin` (separate layout) or `/api`.
- Docker: `NEXT_PUBLIC_GTM_ID` is a **build argument** (default `GTM-MT545HDW`). `NEXT_PUBLIC_*` values are baked in at build time:
  `docker build --build-arg NEXT_PUBLIC_BOT_URL=https://t.me/Peligrosam_bot --build-arg NEXT_PUBLIC_GTM_ID=GTM-MT545HDW -t peligrosa-web .`
- Set `NEXT_PUBLIC_GTM_ID=` (empty) to disable analytics.

## Consent (Google Consent Mode v2, advanced mode)
- Defaults before GTM loads: `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` = **denied**.
- A banner (EN/TR, Accept / Reject) appears after the 18+ gate. The choice is stored in `localStorage` (`peligrosa_consent`) and sent with `gtag('consent','update', ...)`. Ads signals always stay denied.
- Rejecting also removes `_ga*` cookies. The footer's "Cookie settings" reopens the banner.
- No `<noscript>` GTM iframe is used on purpose: without JS, consent cannot be given.
- Strict "basic" mode (no GTM request before consent) is a different setup; ask if your legal advice requires it.

## Events pushed to `dataLayer`
All events also carry `site_language` (page language). No personal data, free text or chat content is ever sent.

| Event | When | Parameters |
|---|---|---|
| `page_view` | First load and each App Router navigation (once per route) | `page_path`, `page_location`, `page_title` |
| `view_character` | Character profile opens | `character_id`, `character_name` |
| `telegram_cta_click` | Any "Open in Telegram" / "Chat with ..." button | `cta_location` (section id or `navbar`), `character_id` (profile buttons) |
| `character_search` | 0.9 s after typing on /characters | `search_term` (only if it matches a character name, else `(no match)`), `results_count`, `search_length` |
| `character_filter` | A filter chip is toggled | `filter_group`, `filter_value`, `action` (add/remove), `active_filters`, `results_count` |
| `character_tag_click` | Tag clicked on a profile | `tag` |
| `language_change` | Language switcher link clicked | `from_language`, `to_language` |

## Required GTM container setup (manual, in tagmanager.google.com)
1. **Google tag (GA4 `G-1NJE15M5NP`)**: trigger *Initialization - All Pages*. In the tag's configuration settings **disable "Send a page view event when this configuration loads"**. The site sends `page_view` itself; leaving it enabled counts the first page view twice.
2. **Tag "GA4 - page_view"**: GA4 Event tag, event name `page_view`, trigger *Custom Event* `page_view`. Add event parameters from Data Layer Variables: `page_location`, `page_title` (and `page_path` as a custom parameter).
3. For each other event above: GA4 Event tag with the same event name, trigger Custom Event, parameters from Data Layer Variables.
4. **Consent**: container settings → enable *Consent overview*; on the GA4 tags set *Additional consent checks* to `analytics_storage` (built-in checks already cover the Google tag).
5. **Do not enable** the built-in *History Change* trigger for GA4 page views (it duplicates SPA page views).
6. In GA4 → Admin → Custom definitions, register the custom parameters you want in reports (`character_id`, `tag`, `filter_group`, ...).
7. Verify with GTM *Preview* and GA4 *DebugView* before publishing the container.
