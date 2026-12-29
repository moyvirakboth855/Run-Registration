# Run-Registration

Frontend prototype of the Fuel 10 (Edition 2 · 10K, presented by NEAK Sport) registration flow
(tickets → participants → review → payment).

Tickets: a **Single Race Ticket** covers 1 runner (price follows `PRICE_TIERS`); a
**Double Race Ticket** covers a pair of 2 runners at its own price. Up to 5 participants
per registration.

## Design

Dark forest-green theme that matches [neaksport.com](https://neaksport.com/), lifted off pure
black so it stays dark but easy on the eyes:

- Page `#0C231C` with one soft green glow at the top, dark panel stage (`#102E24 → #081A14`
  single linear gradient) with a single soft glow orb drifting in the corner (pure CSS, no image),
  headline text in ivory `#F5F2E8` with a faint yellow text-shadow. Gradients are kept few and
  quiet — one gradient per surface, no stacked radial washes
- The form itself sits on **white, eye-friendly cards** (`#FFFFFF` fading to `#FBFDF7`, deep
  racing-green text `#073C35`, light `#E6E2D5` borders) — a light sheet inside the dark stage
- Energy Yellow `#CEDC00` — primary action, EDITION 2, the SAVE pill, glow orb and step-title.
  The Continue button is flat yellow (1px shadow, no gradient, no glow); the glows stay on the
  dark stage around the form
- Racing Green `#00594F` — primary actions, prices and focus rings **on the white cards**
- Heritage Gold `#C6A45C` — small-caps labels (`NEAK SPORT PRESENTS`, section eyebrows) and the medal
- Ivory `#F5F2E8` text on the dark stage, muted `#A8B8B1` hints; on white cards muted `#5F6E68`,
  error `#C62828`
- Date of birth is a native date picker that draws its own calendar glyph inside the field (the
  native indicator is transparent and confined to the field), so nothing sticks out of the box on
  phones; tapping anywhere opens the calendar. "Thai" is hidden from the default nationality list
  and appears once typed
- The Elite/Open category box is minimal and quiet: **Open** sits on white with a faint green wash
  and deep-green value; **Elite** keeps the white base but adds a translucent racing-green tint,
  green border and green type (no heavy fill). **Race details** uses the same dark gradient language
  as the form panel, with the race-day row highlighted in lime
- The size chart shows only the title and the tap-to-pick rows (no helper paragraph or footnote)
- Headlines: Ashcroft (the display face; only the 700 and 900 weights ship, as woff2 in
  `asset/optimized/fonts/`), body: Arial 16px
- Mobile-oriented: 14px side margins, 44–54px tap targets, full-width cards, a sticky bottom
  action row, `100dvh` page height and `viewport-fit=cover` for notched phones; everything stays
  one column below 768px

Brand assets in use — every file the page loads lives in `asset/optimized/` (the only asset folder
tracked in git):

- `asset/optimized/logo-slogan.webp` — header wordmark (white + slogan, 1000px wide downscale of
  `asset/Logo/FUEL10_06_Horizontal_White_Gold_Slogan.png`) with a white/yellow glow; the header
  shows only the presented line, wordmark and EDITION 2 (no meta line)
- `asset/optimized/logo-wordmark.webp` — footer (640px downscale)
- `asset/optimized/nagas-start.jpg` — header background under a deep-green veil (from
  `asset/Finish Line/`)
- `asset/optimized/fonts/ashcroft-bold.woff2` + `ashcroft-black.woff2` — the two Ashcroft weights
  used by the UI
- `asset/optimized/favicon.png` — browser tab icon
- The brand source folders (`asset/Dance`, `asset/Kit`, `asset/Finish Line`, `asset/Fonts`,
  `asset/Logo`) stay local and git-ignored — no photo background behind the form, and the kit,
  shirt, medal and dance photos never reach the repo

The header carries a pointer-follow spotlight (set `--mx` / `--my` in `js/app.js`), and the full
event facts (start time, packet pickup, distance, categories) sit in the collapsed **Race details**
panel below the form, stacked one fact per row (gold uppercase label, ivory value, race day in
glowing yellow). The Race kit step shows only the T-shirt size buttons + chart (no kit strip).

Ticket cards are designed like real tickets: a white-to-ivory gradient surface plus a **stub**
holding the quantity stepper, split by a dashed tear line. The semicircle notches at the tear line
are real CSS mask cut-outs (`mask-image` + `mask-composite: intersect` on `.ticket-card::before`),
so the panel behind shows through them on any screen size; the drop shadow lives on
`.ticket-card::after`, which keeps the glow intact around the punched shape. Each card is just
two compact rows — ticket name, then tier label ("Early price" / "Pair price") with the glowing
SAVE $2 pill and the price — sized so the card is easy to read and tap without wasted height. A picked ticket gets a green ring, an inset
left stripe and a soft yellow glow.

The ticket step's **Continue** button sits on the right and is exactly as wide as the Continue
button on the split Back / Continue steps (half the row minus half the gap: `flex: 0 0 calc(50% - 6px)`). Short runner-facing nudges keep the flow
moving ("Almost there — details for each runner.", "Almost there — check, accept, then pay.",
"Last step — pay to lock your place."), set in `.step-help` / `#participant-nudge` / `#review-help`.

### Accessibility
Quiet, standard-first improvements — no extra chrome:
- White cards: body/labels `#073C35` (11.6:1), muted `#5F6E68` (5.0:1), placeholder `#6B736C`
  (4.6:1), error `#C62828` (5.7:1), gold `#6F5418` (6.8:1), racing green `#00594F` (8.0:1),
  yellow pill `#CEDC00` with `#073C35` text (8.8:1).
- Dark stage: ivory `#F5F2E8` (13.8:1 on `#0B211A`), soft `#D5DDD8` hints, yellow `#CEDC00` (9.8:1).
- Control borders: `--line-input` #7F918A (3.5:1 on white) so field edges stay visible.
- Focus: active inputs turn racing green with a soft green halo; keyboard focus shows a 2px
  outline (green on white cards, yellow on the dark stage).
- Errors: inline message under the field, `aria-invalid` + `aria-describedby` and a polite live
  region; focus jumps to the first invalid field.
- Required fields: the asterisk is marked for screen readers, with ".sr-only" "(required)" text.
- Continue stays disabled until the step can actually proceed (name typed, at least one ticket).

## Live site (GitHub Pages)

Deployed from the `main` branch root: <https://moyvirakboth855.github.io/Run-Registration/>

- GitHub Pages serves the repo as-is, so nothing is built in CI: `js/app.bundle.js` and the CSS
  must be committed (run `npm run build` after touching `js/*.js`).
- `.gitignore` ignores everything under `asset/` except `asset/optimized/`. That folder is
  exactly what the live site loads: the finish-line photo, the two white-gold logos (downscaled
  WebP), the favicon and the two Ashcroft woff2 weights. The rest of the brand material (Dance,
  Kit, Finish Line, OTF/WOFF sources, other logo variants) stays local and never enters the repo.
- The form still posts to `/register`. On Pages that endpoint does not exist — the checkout is a
  front-end prototype until NEAK's backend is connected.

## Run it

Open `index.html` directly in a browser (double-click) — no web server needed.
The page loads `js/app.bundle.js`, a plain script bundled from `js/*.js`, so it
works over `file://`.

The source lives in `js/*.js` as native ES modules. After editing them, rebuild
the bundle (CSS and HTML edits need no build):

```bash
npm install   # once
npm run build # regenerates js/app.bundle.js (or: npm run watch)
```

## Project layout

```
index.html            # markup only (one <form>, four <section class="screen">)
package.json          # build script (esbuild bundles js/app.js → js/app.bundle.js)
css/                  # styles split by area, loaded in order from index.html
  fonts.css           #   Ashcroft @font-face (700 + 900 woff2 from asset/optimized/fonts)
  base.css            #   dark-stage + white-card palette tokens, reset, layout
  header.css          #   dark-green opening section with finish-line photo + footer
  stepper.css         #   top progress stepper
  tickets.css         #   main panel stage + single/double ticket cards
  participant.css     #   participant header, fields, choices
  size-chart.css      #   tap-to-pick T-shirt size chart (race kit step)
  nationality.css     #   searchable nationality dropdown + email hint
  category.css        #   10K time inputs + Elite/Open category box
  receipt.css         #   receipts + policy note
  review.css          #   review cards, waiver, payment slot
  buttons.css         #   primary/secondary buttons
  details.css         #   collapsed Race details panel below the form
  responsive.css      #   mobile breakpoint, field sizing
js/
  config.js           # constants: prices, ticket types, size chart, nationalities, step maps
  helpers.js          # pure functions (no DOM) — testable in Node
  state.js            # single shared state object
  dom.js              # element lookups done once
  ui.js               # error messages, invalid outlines, aria wiring
  order.js            # order summary: tickets → lines, subtotal, promo, total
  pricing.js          # paints the order summary on every receipt + ticket cards
  size.js             # size chart rows; row click picks the size
  category.js         # time parsing + Elite/Open decision
  nationality.js      # dropdown render/open/close
  participant-form.js # form ⇄ participant object sync, email hint
  validation.js       # per-substep field validation
  tickets.js          # add/remove single & double tickets, keeps participants in sync
  review.js           # review cards, remove participant
  navigation.js       # showScreen, stepper, participant substeps
  app.js              # entry point: wires DOM events to modules
  app.bundle.js       # generated by `npm run build` — the script index.html loads
```

## How it fits together

1. `index.html` loads CSS files, then `<script src="js/app.bundle.js">` (a plain script bundled from `js/app.js`, so it also works from `file://`).
2. Each module `import`s only what it needs, so the dependency graph is visible at the top of each file.
3. `state.js` owns the data (`state.participants[]`, `state.tickets`, current screen/substep). Everything else reads/writes `state`.
4. Ticket invariant: `state.participants.length === state.tickets.single * 1 + state.tickets.double * 2`.
   Each participant carries `ticket_type` and, for pairs, a shared `pair_id`.
5. `order.js` turns tickets into money exactly once; every receipt and the final POST read it.
6. `app.js` attaches event listeners; feature modules contain logic.
7. The final submit writes all participants plus the order totals into hidden inputs
   (`serializeParticipants`) and posts the form normally.

## Manual test checklist

- Header: dark green finish-line photo, white glowing FUEL10 wordmark with slogan, glowing EDITION 2 underneath, spotlight follows the pointer.
- Form panel: clean dark gradient stage with one soft glow orb drifting in the top-right corner;
  the cards, inputs, size chart, receipts and waiver are white with deep-green text.
- Stepper: the connecting rail stops cleanly at each dot (done dots are opaque), never crossing them.
- Tickets: Continue sits bottom-right, 190px wide; on mobile the action row is sticky and doubles
  as the panel's bottom edge (no bottom padding, panel gradient lands on `#081A14` before the row,
  row clipped by the panel's rounded corners) so there is no separate block behind the button.
- Tickets: each card is a perforated ticket (main body + qty stub, dashed tear line, cut notches);
  mobile stacks the stub under the body with a horizontal tear line.
- Race details: expands to six stacked facts — gold uppercase labels, ivory values, race day highlighted
  yellow, gold tick on the race-day row.
- Mobile (390px): single column, 46px +/- buttons, 54px action buttons, sticky action row, no
  sideways scroll; Race details and the size chart stay readable at 320–360px.
- Reduced motion (OS setting): the glow orb stops floating; everything else stays usable.
- Nudges: participant, review and payment steps open with one short "Almost there…" line.
- Tickets: starts at 0 with Continue disabled; receipt appears (fades in) after the first ticket.
- Tickets: Double Race Ticket counts pairs; 2 doubles = 4 runners, then + is disabled for double;
  one more single reaches exactly 5 participants and both + buttons lock.
- Tickets: − on a double removes both runners of the last pair.
- Participant: counter shows "Participant 1 of 2 · Double Race Ticket" for pairs.
- Race kit: tapping the XL row selects XL in the size buttons above (and vice versa).
- Bottom: Race details is collapsed; expanding shows race day, start, pickup, distance, categories, venue.
- Participant: Continue enables once a name is typed; each substep validates with inline messages; time `42:29` = ELITE MEN, `42:30` = OPEN MEN.
- Review: pair runners are tagged Double; trash removes the whole pair; the last ticket cannot be removed.
- Review: Edit returns to participant, Back from edit returns to Review.
- Review: `both168` takes $2 off the whole order (e.g. Double $35 → $33); discount line fades in.
- Review: waiver must be checked to reach Payment.
- Stepper: completed steps can be clicked to jump back.
