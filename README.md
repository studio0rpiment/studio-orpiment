# Studio Orpiment — Sound

Scaffold for `sound.orpiment.studio`. React + TypeScript + Vite, mirroring the
structure and design tokens of the main `studio-orpiment` site. Deployed as its
own Vercel project so it can iterate independently.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build to dist/
npm run preview    # preview the production build
```

## Structure

```
src/
  main.tsx                 # entry — mounts <App>, imports global styles
  App.tsx                  # composition root
  components/
    Landing/               # placeholder page (Landing.tsx + Landing.css)
  styles/
    reset.css  tokens.css  global.css
```

Add new work as sibling component folders (each with its own `.tsx` + `.css`),
and an `audio/` or `three/` folder for the sound engine and visuals when ready.

## Go live — one-time setup

The main site's chain is: **Namecheap domain → Vercel → GitHub repo**. This
subdomain follows the same pattern with its own repo + Vercel project.

1. **Create a GitHub repo** and push this folder:

   ```bash
   cd studio-orpiment-sound
   git init
   git add -A
   git commit -m "Scaffold sound.orpiment.studio"
   git branch -M main
   git remote add origin git@github.com:<you>/studio-orpiment-sound.git
   git push -u origin main
   ```

2. **Create a new Vercel project** → Import that repo. Vercel auto-detects Vite
   (settings already in `vercel.json`). Deploy — you'll get a
   `*.vercel.app` URL to confirm it renders.

3. **Add the domain in Vercel**: Project → Settings → Domains → add
   `sound.orpiment.studio`. Vercel will show the DNS record it wants.

4. **Add the DNS record in Namecheap**: Domain List → `orpiment.studio` →
   Manage → Advanced DNS → Add New Record:

   - **Type:** CNAME
   - **Host:** `sound`
   - **Value:** `cname.vercel-dns.com.` (use the exact target Vercel shows)
   - **TTL:** Automatic

   Save. Wait for Vercel to show **Valid Configuration** with an issued SSL
   certificate. Propagation is usually minutes but can take up to 24–48h.

After that, every push to `main` auto-deploys, same as the main site.
