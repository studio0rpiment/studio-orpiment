# sound.orpiment.studio — Engineering Handoff

Last updated at the end of the initial build. This document is for whoever picks
up the project next: what it is, how the interaction is wired, where to change
things, and what's still open. Pair it with `README.md` (which covers the
experience narrative and deploy steps).

## 1. What it is

A single-page, interactive index for Studio Orpiment's music post-production
work, served at `sound.orpiment.studio`. No routing, no backend — one React tree
rendered by Vite. The whole thing is a fixed-viewport composition: a logo, a
theme toggle, a bottom-left wordmark, and a five-line services index whose lines
open into "eye" shapes and drive a full-screen theme flip.

Stack: React 18 + TypeScript + Vite 5. No UI or animation libraries — every
motion is CSS transitions/keyframes keyed off data-attributes that the React
code sets. State changes are triggered by DOM events (`animationend`,
`transitionend`, pointer/touch/keyboard), never by `setTimeout`. That
"action-driven, no timers" rule is a deliberate project constraint; keep to it.

## 2. Run it

```bash
npm install
npm run dev        # http://localhost:5173  (append ?theme=light or ?theme=dark)
npm run build      # tsc --noEmit && vite build   (typecheck is part of build)
npm run preview
```

`tsconfig` has `noUnusedLocals`/`noUnusedParameters` on, so dead code fails the
build. Always run `npm run build` before shipping.

## 3. File map

```
src/
  main.tsx                     entry; mounts <App>, imports the 4 stylesheets
  App.tsx                      composition root: theme, hover-lock, flip overlay
  components/
    Logo/                      "SO" mark (Monstera font; LOGO USE ONLY)
    Title/                     bottom-left Rotor wordmark ("Studio 0rpiment Sound")
    ThemeToggle/               minimal outlined square, light/dark
    Services/                  the eyelid index + ALL of its interaction logic
  hooks/
    useTheme.ts                light/dark; defaults to system; ?theme= override
    usePull.ts                 touch pull-down → single active bar index
  styles/
    reset.css tokens.css fonts.css global.css
  assets/fonts/                Monstera-Bold, PurpleHaze-Variable, rotor-Variable_overlay
```

Most of the complexity lives in `components/Services/Services.tsx` and
`Services.css`. If you only read one pair of files, read those.

## 4. The composition (App.tsx)

`App` renders `Logo`, `ThemeToggle`, `Title`, `Services`, and — while a flip is
running — a fixed full-screen `.wipe` overlay. It owns three pieces of state:

- `theme` (from `useTheme`) — light/dark, applied as `data-theme` on `<html>`.
- `locked` — hover lock. Starts `true`; released on the first real
  `pointermove`/`pointerdown`. Set back to `true` after every flip. While locked,
  `Services` ignores pointer input, so a resting cursor never auto-opens an eye
  on a fresh view.
- `wipe` — the flip overlay descriptor `{ y, flood, resolve, phase }` or `null`.

There is no longer an "opening gesture." It was removed; `Title` is just the
resting wordmark and `Services` is always revealed (`resolved` is passed `true`).
The `.stage` rule in `App.css` is now unused and can be deleted.

## 5. The flip (color flourish → theme swap)

Clicking a bar flips the page. It is a two-phase overlay animation, then a theme
swap underneath:

1. `Services` computes the clicked bar's color and calls
   `onFlipPage(clientY, { bg, ink })`.
2. `App.flipPage` captures `resolve` = the current foreground color (i.e. the
   opposite theme's background) and sets `wipe` with `phase: 'flood'`, filled
   with the bar's `bg`.
3. The `.wipe__lid` SVGs (the same ogee eye shapes) scale up from the click line
   until they cover the screen (`--wipe-dur`). On the upper lid's
   `animationend` → `phase: 'resolve'`.
4. Changing phase swaps the overlay fill from the bar color to `resolve`; CSS
   transitions it (`--resolve-dur`). On the lid's `transitionend` (guarded to
   `propertyName === 'fill'`) → `toggle()` the theme, then after two
   `requestAnimationFrame`s (so the new theme paints under the still-covering
   overlay) drop `wipe` and re-lock.

Net effect: the color is only ever a transient flourish; the page always lands
on plain light or dark, whichever is opposite. The double-rAF is what prevents a
flash of the old theme — don't remove it. Reduced-motion skips the overlay and
just toggles.

## 6. The services interaction (the heart of it)

`Services` renders five `<li.services__bar>`, each containing a
`.services__word` (wrapping per-letter `.services__letter` spans) and two
`.services__eyelid` SVGs (upper + lower ogee lobes). All visual states are CSS,
selected by attributes the component sets. The **attribute contract**:

On the `<aside.services>`:
- `data-resolved` — reveal opacity (always `true` now).
- `data-locked` — mirrors `App`'s lock; disables Shift-mode `:hover`.
- `data-shift` — Shift held (see modes).
- `data-active` — is any bar currently active (hovered)? Drives the word slide.
- `--last` — count-1, for the stagger math.

On each `<li.services__bar>`:
- `data-index` — its index (used by Shift-mode click mapping).
- `data-open` — latched open (default mode only): `!shift && openSet.has(i)`.
- `data-flip` — the pull-ripple's single active bar: `i === pullActive`.
- `data-top` — the active/foregrounded bar: `i === topIndex`. Raises z-index and
  keeps its word on the right.
- `--bi` (index), `--n` (label length), and per-bar `--bar-bg`/`--bar-ink`.

### Modes

**Default** — apertures are small (45vw), staggered left→right down the list
(`left: calc(--bi / --last * (100vw - 45vw))`), with the higher `--eyelid-h-shift`
excursion. They **latch open** so several can be held open at once. Foreground and
latch are chosen by **cursor proximity**, not by which shape is stacked on top —
this is the fix for "pointing at one foregrounds the neighbour." A global
`pointermove` handler maps the cursor x to the nearest aperture center
(`barFromPoint`) and sets `topIndex` + adds to `openSet`. The default apertures
are `pointer-events: none`; selection is purely the proximity math.

**Shift held** — one full-width (70vw) centered aperture, single-open hand-off.
Here the apertures are `pointer-events: auto` (only the painted open lobe has
area, so it keeps itself open while the cursor is inside it). Foreground comes
from `onPointerEnter` on the bar line.

**Touch / pull** — `usePull` maps a downward drag to a single active bar index
that ripples down the list (`data-flip`). It also `preventDefault`s the pull so
iOS pull-to-refresh doesn't hijack it, and registering the touch listener
incidentally enables `:active` on iOS.

### The hit-zone (important, subtle)

`barFromPoint` gates vertically to a band around the list's bounding rect. The
band's margin is **conditional**: `0` when nothing is open (so the zone is just
the thin bar), and ~`9.5rem` once something is open (so you can move across the
tall open apertures to keep them active). Moving off the band into empty space
clears `openSet` (closes everything) and `topIndex` (words slide back right).

### Words

Labels rest on the right (`translateX(0)`). When `data-active` is set, every bar
`:not([data-top])` slides its word to the far left
(`translateX(calc(100% + 2*--edge - 100vw))`, which uses the word's own width so
it lands flush at any length). The active bar keeps its word right.

### Rotation

Letters spin on Rotor's `RTTX` (rotation) axis as a bar opens, staggered per
letter by `--i`. The first line ("musical post production") spins a full **360°**
so it always lands readable; the others rest at 180° (upside-down) and right
themselves to 0° when open.

### Colors

Per-bar: musical = theme inverse (`--color-fg`/`--color-bg`), editing = fuchsia
`#C71585`, tuning = forest green `#228B22`, mixing = orpiment `#EEBD34`,
mastering = gold `#FFD700`, each with a contrasting `--bar-ink`. These fill the
aperture and rectangle on open, and are the flood color on click.

## 7. Hooks

- **useTheme** — `{ theme, toggle }`. Initial value from `?theme=light|dark`
  URL override, else `prefers-color-scheme`. Applies `data-theme` on `<html>`;
  follows OS changes until the user makes an explicit choice.
- **usePull(count)** — window touch listeners → the single active bar index at
  the pull front, or `null`. `touchmove` is non-passive so it can suppress
  pull-to-refresh (single-finger, downward only, when cancelable).

## 8. Tuning tokens (styles/tokens.css)

| Token | What |
|---|---|
| `--eyelid-h` / `--eyelid-h-shift` | aperture depth (Shift mode vs default) |
| `--rotate-dur` / `--rotate-ease` / `--rotate-stagger` | letter spin |
| `--word-dur` | word slide speed |
| `--wipe-dur` / `--resolve-dur` | flip flood, then color resolve |
| `--edge` | shared corner inset (logo, toggle, wordmark, word travel) |
| `--svc-size` / `--svc-wght` | services text size/weight (light gets a touch larger) |
| `--color-paper` / `--color-ink` / `--color-orpiment` | palette |

Aperture width (45vw) and the click flood are literals in `Services.css` /
`Services.tsx` — search `45vw` and the `SERVICES` array respectively.

## 9. Gotchas

- **Shift detection** reads `shiftKey` off pointer events too (not just
  keydown), because a bare `keydown` is missed when the page doesn't have focus
  (e.g. a preview pane). Keep that redundancy.
- **`shiftRef` only reacts on change** — the sync must not clear `openSet` on
  every `pointermove`, or default latches never persist.
- **Proximity, not hit-test** — default foreground is deliberately computed from
  cursor x, not `:hover`/`pointerenter` on the shapes, to avoid overlapping
  neighbours stealing the pointer.
- **Don't remove the double `requestAnimationFrame`** in `finishFlip`; it's what
  lets the new theme paint before the overlay lifts.
- **Fonts:** Monstera is logo-only. Purple Haze is currently unused (the opening
  gesture that used it was removed) but intentionally kept — see Open items.

## 10. Open items / next steps

- **Purple Haze weight** — ~3.1 MB `.ttf`, currently unused. Kept for now. If it
  stays unused, drop the `@font-face`, `--font-display`, and the file; otherwise
  subset/convert to `woff2` if it's reintroduced.
- **Rotor `.ttf`** (~448 KB) is used by the wordmark and services — worth a
  `woff2` conversion for first paint.
- **Delete `src/components/Landing/`** if the placeholder folder is still present
  (superseded; it couldn't be removed from the build sandbox).
- **`.stage` rule** in `App.css` is dead after the gesture removal.
- **Possible future direction discussed:** the eye opening could reveal a route
  or an r3f (three.js) canvas instead of flipping the theme — the flip's
  `animationend`/overlay pattern is the hook for that. The main `studio-orpiment`
  site already uses `@react-three/fiber`, so pulling it in is low-friction.

## 11. Deploy

Namecheap domain → Vercel → GitHub repo, its own project. Full steps in
`README.md` §"Go live". Vercel auto-detects Vite via `vercel.json`; push to
`main` auto-deploys.
