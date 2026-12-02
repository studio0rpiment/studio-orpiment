# sound.orpiment.studio

The Sound subdomain of Studio Orpiment — a single-page, interactive index for
the studio's music post-production work. React + TypeScript + Vite, sharing the
palette and fonts of the main `studio-orpiment` site, deployed as its own Vercel
project so it can iterate independently.

## The experience

**Opening gesture.** On load the word "Sound" appears at its biggest in Purple
Haze (a variable display font), centred and bleeding past the viewport edges. It
resolves from fat to thin over ~1.5s, dissolving in its second half, and hands
off — the moment its animation ends — to the resting state: the small monospaced
Rotor wordmark "Studio 0rpiment Sound" pinned bottom-left, and the services
index. Reduced-motion visitors skip straight to the resting state.

**The services index.** Five lines — `musical post production`, `editing`,
`tuning`, `mixing`, `mastering` — sit right-aligned. Each is a full-bleed bar
whose top and bottom lines open into a matched pair of ogee "eyelids": a curve
with horizontal tangents where it meets the line (concave shoulders that ease
in, convex at the peak), scaling open vertically. Together the two lids form an
eye. Each bar carries its own colour — musical is the theme inverse, then
fuchsia, forest green, orpiment, gold — and its label spins on Rotor's rotation
axis (`RTTX`) as it opens, rippling letter by letter. Musical spins a full 360°
so it always lands readable; the others rest upside-down and right themselves.

**Words follow the pointer.** Labels rest on the right. When a bar becomes
active the other words shoot to the far left and the active one stays right;
move across and each returns in turn. Move off into empty space and every bar
closes and the words slide home.

**Flip.** Clicking a bar floods the screen with that bar's colour as a
flourish, using the same eyelid shapes scaled up until they cover everything —
then the fill resolves to the opposite light/dark background and the theme
swaps underneath, so the page always lands on plain light or dark. A colour
is never the final state; it's the transition.

## Interaction model

The interactive hit-zone is the thin bar when everything is closed, and expands
to cover the open apertures once something is open (so you can move across them),
collapsing back when they close.

- **Default** — the small apertures are staggered left→right down the list. The
  bar nearest the cursor foregrounds and latches open, so you can hold several
  open at once; the nearest rides on top. Selection is by proximity, so pointing
  at one never foregrounds an overlapping neighbour.
- **Shift held** — switches to a single full-width, centred aperture with
  hand-off behaviour: one open at a time, following the pointer.
- **Touch / pull** — a downward pull on the page ripples a single open bar down
  the list (one at a time), suppressing iOS pull-to-refresh so the gesture is
  ours.

After any flip, and on first load, hover is locked until the pointer actually
moves — so a resting cursor never auto-opens an eye on the fresh view.

## Architecture

```
src/
  main.tsx                     # entry — mounts <App>, imports global styles
  App.tsx                      # composition root; theme + the flip overlay
  components/
    Logo/                      # "SO" wordmark (Monstera; logo use only)
    Title/                     # the opening "Sound" gesture
    Services/                  # the eyelid index + all its interaction
    ThemeToggle/               # minimal outlined light/dark toggle
  hooks/
    useTheme.ts                # light/dark, defaults to system; ?theme= override
    usePull.ts                 # touch pull → active bar index
  styles/
    reset.css tokens.css fonts.css global.css
  assets/fonts/                # Monstera, Purple Haze, Rotor Overlay (variable)
```

The interaction is action-driven: animations are the work, but state changes are
triggered by events (`animationend`, `transitionend`, pointer events) rather than
timers. The eyelid open/close, colour invert, letter rotation, word slide, and
flip are all CSS transitions keyed off data-attributes that `Services` sets.

### Tuning tokens (`src/styles/tokens.css`)

- `--eyelid-h` / `--eyelid-h-shift` — aperture depth (default vs Shift)
- `--rotate-dur` / `--rotate-ease` / `--rotate-stagger` — letter spin
- `--word-dur` — word slide speed
- `--wipe-dur` / `--resolve-dur` — flip flood, then colour-resolve
- `--edge` — shared corner inset (logo, toggle, wordmark edge)
- Colours: `--color-paper`, `--color-ink`, `--color-orpiment`

## Develop

```bash
npm install
npm run dev        # local dev server (append ?theme=light or ?theme=dark to preview a mode)
npm run build      # typecheck + production build to dist/
npm run preview    # preview the production build
```

## Go live — one-time setup

The chain mirrors the main site: **Namecheap domain → Vercel → GitHub repo**,
with its own repo and Vercel project.

1. **Create a GitHub repo** and push this folder:

   ```bash
   cd studio-orpiment-sound
   git init
   git add -A
   git commit -m "sound.orpiment.studio"
   git branch -M main
   git remote add origin git@github.com:<you>/studio-orpiment-sound.git
   git push -u origin main
   ```

2. **Create a new Vercel project** → import that repo. Vercel auto-detects Vite
   (settings in `vercel.json`). Deploy to get a `*.vercel.app` URL to confirm.

3. **Add the domain in Vercel**: Project → Settings → Domains → add
   `sound.orpiment.studio`; Vercel shows the DNS record it wants.

4. **Add the DNS record in Namecheap**: Domain List → `orpiment.studio` →
   Manage → Advanced DNS → Add New Record — Type `CNAME`, Host `sound`, Value
   `cname.vercel-dns.com.` (use the exact target Vercel shows), TTL Automatic.
   Wait for Vercel to show **Valid Configuration** with an issued SSL cert.

After that, every push to `main` auto-deploys.

## Notes

- Purple Haze is ~3.1 MB as `.ttf`; subsetting to the glyphs of "Sound" (or
  converting to `woff2`) would cut first-paint weight significantly.
- Monstera is logo-only — the "SO" mark and nothing else.
- The old placeholder `src/components/Landing/` can be deleted if still present.
