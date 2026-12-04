# CLAUDE.md: SorareDB

Read `AGENTS.md` (Cloudflare Workers rules) and load the `soraredb` skill at the start of every task.
The product spec is `C:\Users\quim2\Downloads\Sorare-Insights-Especificacao-Completa.docx`. Where this file
and the spec disagree on product behaviour, the spec wins. Where they disagree on visual style, this file wins.

The owner writes in Portuguese (Portugal). The site interface is in English.

---

## 0. The rule that matters most

SorareDB is a football and card-market tool for Sorare managers. It should feel like matchday:
floodlit stands at night, a scoreboard, chalk lines on grass, a printed team sheet. If a stranger could glance
at a page for two seconds and say "an AI made this", it has failed, even if the code works.
When in doubt, make the specific football choice, not the safe generic one.

---

## 1. Brand (from the spec, these override everything below)

- Charcoal page `#1B1B1C`, graphite panels `#252526`, chalk-white text `#EDEDEB`.
- Scoreboard yellow `#FFD052` **only** on the current selection and the main action. Never as decoration.
- Square buttons with the bottom-right corner cut and a short bevel. This is the one signature shape.
  Keyboard focus stays visible inside the cut.
- Low-opacity side light, like stadium floodlights, is the background reference. It moves slowly and stops
  with reduced motion.
- Colour lives in content: Sorare cards, club crests, flags, score ratings `.s0`–`.s5`. The chrome stays neutral.
- Red is reserved for events (Live, a card, relegation) and always comes with text or a shape.
- **Exception:** the site icon (`SITE_ICON_PNG`) is the owner's chosen icon and stays as it is, even though
  it is purple. Purple is not used anywhere else.
- Tokens live in the `/* Matchday system */` block of `src/worker.js` (`--bg --card --raised --line --ink
  --mute --quiet --accent --r-panel --r-card --r-ctl --mono`). New styling goes there or after it.

---

## 2. Hard bans

These are the fingerprints of vibe-coded UI. Do not ship them.

- No purple, violet or indigo as a brand or UI colour (the icon above is the only exception).
- No hue gradients on surfaces, buttons or text. No gradient-filled headline words.
- No glows, coloured shadows, glassmorphism, blurred blobs or neon borders.
- No emoji in headings, labels or buttons. Use one line-icon style at one size and stroke.
- No rounded "card" boxes around every section. Sections sit open on the background, divided by hairlines.
  Corners are square (2px at most), except people photos, status dots and Sorare card art.
- No numbers without a source. Every price, score or count must come from real data and say what it compares to.
- No interchangeable SaaS copy ("Why choose", "Supercharge", "Unlock"), no exclamation marks, no greeting headlines.
- No uppercase tracked labels, no 700–900 weights, no italic for emphasis.
- No looping animation except the live indicators (live dot, live minute bar).

---

## 3. Typography

- Body and interface: `DM Sans`, weights 400–600, sentence case.
- Figures (scores, prices, points, ranks, dates in tables): `--mono` with `font-variant-numeric: tabular-nums`.
- Hierarchy comes from size and colour, not weight. Tight tracking only on large display text, never on small text.
- Display face: `Archivo` at `font-stretch:125%`, weight 600, for page titles and the big match scores only
  (wide scoreboard lettering). It also draws the slowly drifting outline word behind each page.

---

## 4. Data honesty (from the spec)

- A floor is the lowest live single-card offer for the same player, rarity and In-season or Classic.
  Never mix In-season and Classic prices.
- An error is not zero. Distinguish loading, confirmed, stale, incomplete and failed, and say which.
- Show when data was observed ("Updated 8 min ago", "checked 22:18") and where a value comes from.
- Swaps and bundles never count as unit sales.
- Respect Sorare and SportAPI limits: cache, coalesce requests, back off on 429. The budget is €0.

---

## 5. Layout

- App proportions: the content fills the width, sections have varied sizes, one main element per screen.
- Numbers align right in one column; labels on one line; icons in one column.
- Spacing on a 4px grid. Space inside a group is smaller than space between groups.

---

## 6. Motion

- Motion explains something real: a goal (the score rolls up), a table move (the row slides),
  a value changing (it counts), a page change (short fade).
- One easing curve (`--ease-out`) and the durations `--dur-fast`, `--dur-mid`, `--dur-in`.
- Animate only transform, opacity and colour. Everything respects `prefers-reduced-motion`.

---

## 7. Responsive

- Check 375, 768, 1024 and 1440px. No horizontal page scroll, no clipped or overlapping text.
- Tap targets at least 44×44px on touch. Dense tables simplify on phones (fewer columns, "Full table" to expand).
- Spec targets: Windows and Android first, iOS touch navigation covered.

---

## 8. Quality floor

- Visible keyboard focus on every interactive element. Semantic HTML, labelled controls, alt text on meaningful images.
- The HTML template is `String.raw` with backticks: never put a backtick or `${` in CSS or HTML text.
- Watch specificity: older CSS layers sit above the Matchday block, so check that new rules actually apply.

---

## 9. Check your work before calling it done

1. Preview with `node .claude/skills/soraredb/scripts/preview.mjs src/worker.js` and open
   `http://localhost:8799`. Look at desktop and phone widths. Server changes only show after deploy.
2. Build check: `npx.cmd wrangler deploy --dry-run --outdir ..\dist-check`.
3. Keep a backup copy of `src/worker.js` (`..\worker.pre-<name>.js`) before each change, then deploy.
4. Run the checklist below. Every answer must be **no**:
   - [ ] Is any purple used besides the site icon?
   - [ ] Are there gradients, glows or frosted glass?
   - [ ] Is yellow used for anything other than the selection or the main action?
   - [ ] Is any number shown without its source, period or comparison?
   - [ ] Are there emoji, exclamation marks or generic SaaS phrases?
   - [ ] Is a section wrapped in a rounded box when it could sit open?
   - [ ] Does anything loop or bounce that is not live?
   - [ ] Does it break, clip or scroll sideways at 375px?
5. Remove one thing that is not earning its place.
6. Tell the owner what was checked, what changed, and what was not verified.
