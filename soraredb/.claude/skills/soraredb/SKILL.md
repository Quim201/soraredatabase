---
name: soraredb
description: Context and workflow for the SorareDB Cloudflare Worker (src/worker.js) — where things live, how Sorare's API really behaves, how to preview, verify and deploy safely, and the design rules. Load at the start of any task on this project.
---

# SorareDB

One Cloudflare Worker, `src/worker.js` (~2900 lines). It serves the whole site: a single
HTML page with inline CSS and JS (the `HTML()` template, top of the file) plus `/api/*`
routes that call Sorare's GraphQL API. Live at https://soraredb.joaquim201pedro.workers.dev.
The owner talks in Portuguese (Portugal); the site UI is in English. Their Sorare slug is `quim201`.

## Map of the file

- `HTML()` template — all CSS in one `<style>`. Older layers first; the **`/* Matchday system */`**
  block near the end of the CSS is the design source of truth and overrides them. New styling goes there.
- Front-end JS (same template): `route()` dispatches pages — `home()` Football centre,
  `manager()` Gameweek, `player()`, `club()`, `gallery()`, `trades()`, `builder()`, `rewardsPage()`, `publicGameweeks()`.
- The template is `String.raw` with backticks: never put a backtick or `${` inside CSS/HTML text.
- Server: `gql(env, query, vars, access?)` (adds `Bearer` when given a user token), `authGql`,
  `session()`, `renewSession()`, `managerData()` (Gameweek), `centreData()`, `priceRoute`, `floorRoute`.
- Secrets live only in Cloudflare (`SORARE_API_KEY`, OAuth, `SESSION_SECRET`); there is no `.dev.vars`.

## How Sorare's API really behaves (learned the hard way)

- No introspection. Full SDL: `curl -s https://api.sorare.com/graphql/schema` (~1MB) — grep it.
- Without an API key: complexity ≤ 500, depth ≤ 7. Good for quick public probes with curl.
- `so5Fixtures(eventType:)` only accepts CLASSIC, DAILY, MEDIA_LEAGUE, RANDOMIZED. In-season
  leaderboards live inside the Classic fixture.
- Gameweek lineups come from three places, all merged in `managerData()`:
  1. `so5Fixture.so5LineupsPaginated(userSlug)` — public Classic + In-season + Rooms (40 pages × 5).
  2. When the signed-in owner views their own page: `mySo5LineupsPaginated` with their token.
  3. **PRO In-season streak teams are not So5 lineups**: `currentUser.boards(mode:CAREER, sport:FOOTBALL, engaged:true)`
     → `steps { level target rewardConfigs myLineups { ... on TaskLineupInterface { taskAppearances } } }`.
     Owner-only. Matched to the Gameweek by game dates.
- Rooms: leaderboard `isArena`, `so5LineupsCount` (≤ 20 = a room), `so5League.displayName`.

## Workflow

Windows + PowerShell: use `npx.cmd`, never `npx` (script policy blocks `npx.ps1`).

1. Backup exists at `..\worker.original.js` (original download). Don't overwrite it.
2. Edit `src/worker.js`. Check it builds: `npx.cmd wrangler deploy --dry-run --outdir ..\dist-check`.
3. Preview with real data (no secrets needed): run
   `node .claude/skills/soraredb/scripts/preview.mjs src/worker.js` in the background, then open
   `http://localhost:8799` with the browser pane's `preview_start` (url). Pages come from the local file,
   `/api/*` is proxied to the live site — so server-side changes are NOT visible here, only UI.
   (`wrangler dev --remote` fails on this machine with `spawn UNKNOWN`.)
4. **Ask before deploying** — `npx.cmd wrangler deploy` publishes to the live site immediately.
5. Server/owner-only changes can only be verified after deploy: run `npx.cmd wrangler tail soraredb --format pretty`
   in the background, add temporary `console.log`s, ask the owner to reload their page, read the logs,
   then remove the logs and redeploy. Rollback: Cloudflare dashboard → Workers → soraredb → Deployments.
6. Quick public check after deploy: `curl -s "<site>/api/manager?slug=el_pepito-fast-reply"` should return ~37 lineups.

## Design rules

Spec palette: charcoal `#1B1B1C` page, graphite `#252526` panels, yellow `#FFD052` only for the
selected item and the main action. Tokens are CSS variables in the Matchday block (`--bg --card --raised
--line --ink --mute --quiet --accent --r-panel/--r-card/--r-ctl --mono`).
- Signature: square buttons with the bottom-right corner cut and a short bevel (spec).
- Figures (scores, points, prices) in `--mono`, tabular. Weights 400–600. Sentence case, no tracked caps.
- Colour lives in content (Sorare cards, crests, score ratings `.s0`–`.s5`); chrome stays neutral.
- No looping animation except the live dot; no hover lifts or scales.
- For a redesign pass use the `unslop` skill (`/unslop`) and follow its passes and checklist.
