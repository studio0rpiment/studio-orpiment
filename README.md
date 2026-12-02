# Studio Orpiment sites

One repository, two sites, one shared package.

| Folder | Site | Vercel project root |
|---|---|---|
| `sites/studio-orpiment` | orpiment.studio, the main studio site | `sites/studio-orpiment` |
| `sites/studio-orpiment-sound` | sound.orpiment.studio, the sound site | `sites/studio-orpiment-sound` |
| `packages/shared` | the palette and the two fonts both sites use | not deployed |

Each site is its own Vite + React + TypeScript app with its own `package.json`,
`vercel.json` and notes. The repository is an npm workspace: one `npm install`
at the root, one `package-lock.json` at the root.

## Run

```bash
npm install          # once, at the root
npm run dev:studio   # main site, http://localhost:5173
npm run dev:sound    # sound site, http://localhost:5173
npm run build        # typecheck and build both sites
```

A script of one site can also be run from the root:
`npm run <script> -w studio-orpiment` or `-w studio-orpiment-sound`.

## The shared package

`packages/shared` holds what both sites use, and nothing else:

- `palette.css`: the three studio colours (paper, chocolate, orpiment) as HSL channels.
- `fonts/Monstera-Bold.ttf`: the SO logo. Logo use only.
- `fonts/rotor-Variable_overlay.ttf`: Rotor Overlay, text and wordmark.

Each site reaches it through the `@shared` alias in its `vite.config.ts`.
Fonts that one site alone uses stay in that site's `src/assets/fonts/`.

## Deploy

Each site is a separate Vercel project connected to this repository. In each
project, Settings → Build and Deployment → Root Directory is the site's folder
from the table above. Vercel installs from the root lockfile and builds the
site with its own `vercel.json`. A push to `main` deploys both projects.

`npm run ship` inside a site commits and pushes the whole repository, not
that site alone.

## History

This repository joins two earlier repositories, `studio-orpiment` and
`studio-orpiment-sound`, with the commits of both kept. To read a file's
history from before the join: `git log --follow -- <path>`.
