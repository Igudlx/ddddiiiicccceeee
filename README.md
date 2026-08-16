# Userscript host (GitHub → Vercel → Tampermonkey)

Hosts a Tampermonkey userscript as a **tiny loader + obfuscated payload**,
so the code visible in Tampermonkey (or in a public GitHub repo) isn't
your real, readable logic.

## How it's laid out

```
userscript-host/
├── src/
│   └── core.js                        ← your REAL logic — stays local, never committed
├── public/
│   ├── scripts/
│   │   └── steal-a-brainrot.user.js   ← the loader — this is all Tampermonkey ever shows
│   └── payload/
│       └── core.js                    ← obfuscated build output of src/core.js — this IS committed
├── vercel.json
├── package.json
├── .gitignore                         ← excludes src/ so raw logic never reaches GitHub
└── README.md
```

### How the hiding actually works

1. The file Tampermonkey installs (`scripts/steal-a-brainrot.user.js`) contains
   almost nothing — just a `GM_xmlhttpRequest` call that fetches
   `payload/core.js` and executes it with `Function(...)`. That's the only
   thing anyone sees if they open the script in Tampermonkey's dashboard.
2. Your actual logic lives in `src/core.js`, which you edit locally.
   `npm run build` runs it through `javascript-obfuscator` (renamed
   variables, flattened control flow, encoded strings) and writes the
   result to `public/payload/core.js` — **that's** the file that gets
   deployed and fetched at runtime.
3. `.gitignore` excludes `src/`, so the readable original never ends up in
   git history or on GitHub — only the scrambled build output does.

**Honest limit:** this defeats casual "view source and copy it" — it
does not stop someone determined enough to sit down and deobfuscate it, or
who inspects the network request and works through the payload by hand.
There's no way to make code that runs in someone else's browser truly
unreadable to them. If there's logic you need to keep fully private (e.g.
scoring/anti-cheat rules), keep that on a server endpoint you control and
have the payload just call it — never ship it client-side at all.

## 1. Install dependencies & build once

```bash
npm install
npm run build
```

This generates `public/payload/core.js` from `src/core.js`. Re-run
`npm run build` any time you change `src/core.js`.

## 2. Push this to GitHub

```bash
git init
git add .
git commit -m "Userscript host"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

`src/core.js` will NOT be included (see `.gitignore`) — only the built
`public/payload/core.js` goes up. The repo can be public without exposing
your real source.

## 3. Connect the repo to Vercel

Done in the Vercel dashboard, not in code:

1. vercel.com → **Add New… → Project**.
2. Import the GitHub repo.
3. Framework Preset: **Other**. Leave Build Command / Output Directory
   blank — Vercel auto-serves the `public/` folder.
4. Deploy.

Every push to `main` auto-redeploys.

## 4. Point the loader at its real URL

Once deployed you'll have a domain like `steal-a-brainrot.vercel.app`.
In `public/scripts/steal-a-brainrot.user.js`, replace every
`REPLACE-WITH-YOUR-PROJECT.vercel.app` with that real domain (there are
four spots: `@connect`, `@downloadURL`, `@updateURL`, and the payload
`url`). Commit and push.

## 5. Install in Tampermonkey

Open `https://<your-project>.vercel.app/scripts/steal-a-brainrot.user.js`
directly in a browser tab — Tampermonkey detects the header and prompts
to install.

## 6. Shipping updates

1. Edit `src/core.js`.
2. `npm run build`.
3. Bump `@version` in the loader if you want Tampermonkey to flag it as
   an update (optional — the payload is re-fetched on every page load
   regardless, so logic changes apply immediately either way).
4. Commit + push → Vercel redeploys automatically.
