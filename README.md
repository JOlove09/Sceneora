# Sceneora — Midnight Premiere

A cinematic movie and TV discovery application built from the original Sceneora Next.js source. It is a **discovery/tracking website, not a movie streaming service**. Movie, TV, cast, episode, video and provider metadata is fetched from TMDB.

## Features

- Midnight Premiere responsive UI with motion, hero, spotlight, movie and TV shelves.
- Real TMDB trending and discover catalogues; genre/year/rating/sort filters and pagination.
- Search for movies, shows and people, with live title suggestions.
- Movie and TV details, trailers, cast profiles, related titles and regional streaming-provider listings.
- TV seasons, episodes and (for signed-in users) episode-by-episode watch tracking.
- Tonight's Pick: shuffle through trending films.
- Supabase-authenticated email/password accounts (once configured), watchlists with status, personal profile, reviews (with spoilers), custom public/private collections, and related-title suggestions based on saved titles.
- Route-level loading states, error and 404 pages, SEO metadata baseline, keyboard-focus states and reduced-motion support.

## Requirements (Windows)

1. Install **Node.js 22 LTS or newer supported version** and Git (optional).
2. Open the extracted `sceneora_complete` directory in VS Code.
3. Run commands in PowerShell, **from the folder containing `package.json`**.

```powershell
npm ci
Copy-Item .env.example .env.local
```

Open `.env.local` and paste your existing **TMDB API Read Access Token**:

```env
TMDB_READ_ACCESS_TOKEN=YOUR_ACTUAL_TMDB_READ_ACCESS_TOKEN
```

Do **not** include the word `Bearer`. This credential is used only by the Next.js server. The original ZIP contained `.env.local`, but **this handoff ZIP excludes it** to avoid exposing personal credentials. Copy your token from your existing local project, not from screenshots or messages.

Then start:

```powershell
npm run dev
```

Visit **http://localhost:4000**. The first launch requires an internet connection to reach TMDB and load Google fonts. If port 4000 is occupied, stop the process using it before starting Sceneora.

## Optional: enable accounts, library, reviews, collections & episode tracking

The public movie/TV discovery site needs only TMDB. User-owned data needs a **Supabase project** (PostgreSQL + Supabase Auth). No database credentials are included in this ZIP.

1. Create a Supabase project at <https://supabase.com/>.
2. Open **SQL Editor** and execute `supabase/schema.sql` **once** in your new project. The script creates tables, a new-account profile trigger, and row-level security policies.
3. Under Project Settings → API Keys, obtain a **publishable or anon public key** and the project's URL. Never use the `service_role` or secret admin key.
4. Append to `.env.local`:

   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_publishable_or_anon_key
   ```

5. Under Authentication → URL Configuration, set the site URL to **http://localhost:4000** for local development. If email confirmation is enabled, users must confirm their email address before logging in. Configure appropriate redirect URLs when deploying.
6. Restart the Next.js dev server after adding environment variables.
7. Test `/signup`, email verification as needed, `/login`, `/watchlist`, `/collections`, `/profile` and reviews on a title page.

**Security design:** Tokens are stored in HTTP-only SameSite cookies, requests to Supabase PostgREST use the signed-in user's JWT (not a service-role key), and every user-owned table is protected by PostgreSQL RLS. These are foundations for security, not a substitute for a production security review.

## Main pages

| Page | URL |
|---|---|
| Home | `/` |
| Browse movies | `/movies` |
| Browse TV | `/tv` |
| Movie details | `/movie/123` (valid TMDB ID) |
| TV details | `/tv/123` (valid TMDB ID) |
| TV episode guide | `/tv/123/season/1` |
| Cast/person | `/person/123` |
| Full search | `/search` |
| Discover by mood | `/discover` |
| Tonight's Pick | `/tonight` |
| My watchlist | `/watchlist` |
| My collections | `/collections` |
| Recommendations | `/for-you` |
| Community reviews | `/community` |
| Profile | `/profile` |
| Sign in / sign up | `/login` and `/signup` |
| About/Credits | `/about` |

## Validate and build

```powershell
npm run check
npm run build
npm start
```

- `npm run check` runs TypeScript and ESLint.
- `npm run build` produces a production build on a machine with the proper Next.js native binaries and access to any packages/fonts required at build time.
- `npm start` runs the production build on **port 4000**.

**Verification performed during the handoff:** TypeScript (`tsc --noEmit`) and ESLint over `src` both passed. A full Next.js production build **was attempted but could not complete in the Linux packaging environment** because the ZIP only included the Windows SWC native binary, and npm registry access was unavailable. Use `npm ci` and `npm run build` on Windows to verify the production build. TMDB and Supabase live integration tests could not be run from this packaging environment because credentials and external services are not available here.

## Before a public launch

The project is a feature-rich working source foundation, **not yet a launch-certified social network**. Complete the following before public release:

- Perform a production build and browser testing with your TMDB token and a configured Supabase project; test sign up, email confirmation, refresh, logging out, reviews and all RLS policies with separate accounts.
- Set deployment environment variables securely and configure the production Supabase auth redirect URL; enforce HTTPS.
- Add a formally **approved TMDB logo** from <https://www.themoviedb.org/about/logos-attribution> in the About/Credits section. The required API attribution text is already present. Follow TMDB licensing and JustWatch provider attribution requirements.
- Add reporting, moderation and anti-spam/rate limiting for public reviews and collections before allowing general public posting.
- Implement user-data export/account deletion, contact information, complete legal/privacy notices and a privacy review for your region.
- Add production monitoring, backup/restore, end-to-end browser tests, accessibility QA and analytics only after assessing consent and privacy.
- If you later commercialize Sceneora, contact TMDB about the appropriate commercial API arrangement.

## Architecture notes

- Next.js 16 App Router + React 19 + TypeScript, Tailwind CSS 4, Motion, Lucide.
- Public API integration runs server-side (`src/lib/tmdb.ts`). No `NEXT_PUBLIC_` TMDB token.
- Next.js route handlers under `src/app/api/` implement account, watchlist, reviews, collections, episodes and recommendation endpoints.
- Supabase Auth and PostgREST use the built-in `fetch` API, so no extra client dependency or elevated Supabase service key is required.
- User data belongs to Supabase, **not TMDB**; saved content references TMDB IDs and a few display fields.
- `cacheComponents: true` is retained from the uploaded project. Data-dependent UI is placed under Suspense boundaries.

Original `node_modules`, `.next`, `.git` and `.env.local` are intentionally not included. Run `npm ci` for a clean installation.
