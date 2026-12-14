# Joel Cherian Santosh — Portfolio

Neo-brutalist bento-grid portfolio. Vite + React + Tailwind CSS, no backend.

## Edit content
Everything (text, links, skills, projects, contact info) lives in **`src/data/content.js`**.
Search that file for `TODO` to find placeholders. Any link left as `''` hides its button;
industry project cards with no links show the 🔒 confidential stamp instead.

## Add your media (in `/public`)
| File | Used for |
|---|---|
| `me.jpeg` | Polaroid photo (portrait ~4:5) |
| `insubroker-1.png`, `insubroker-2.png` | InsuBroker phone mockups (portrait phone screenshots) |
| `handmusic.mp4` | Hand Music demo video (muted, loops) |
| `resume.pdf` *(optional)* | then set `site.resumeUrl = '/resume.pdf'` |

Missing files show styled placeholders, so the site never breaks.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Deploy on Vercel
Push to GitHub → "Add New Project" on vercel.com → import the repo. Vercel auto-detects Vite
(build: `npm run build`, output: `dist`). Or run `npx vercel` from this folder.

## Hand Music playground
The in-browser chord wheel uses MediaPipe Hands (loaded on demand from jsDelivr + Google's model CDN)
and the Web Audio API. Camera access needs HTTPS (Vercel provides it; `localhost` also works).
Without a camera, visitors can click & drag on the wheel.
