# Saraswati TV — API Proxy & App Update Kit

Is ZIP mein sab kuch ready hai taaki koi bhi user bina apni API key daale aapke **Saraswati TV** app mein YouTube lectures search kar sake aur **AI Guru** use kar sake.

## Files inside this ZIP
- `worker/worker.js` — Cloudflare Worker proxy code (YouTube Data API v3 + Gemini API).
- `app/api-config.js` — Drop-in helper jo aapke app ko Worker URL se jodta hai (with `videos.json` fallback).
- `app/videos.json` — Curated playlist fallback (offline / quota khatam hone par).
- `app/index.html` — Ready-to-test Fire TV / Mobile compatible page.

## Setup Steps (Phone par 5 minute)
1. **Cloudflare Worker banayein:**
   - Browser mein `dash.cloudflare.com` kholein → **Workers & Pages** → **Create** → **Create Worker** (naam: `saraswati-api`).
   - **Settings** → **Variables and Secrets** mein jaakar 2 **Secret** add karein:
     - `YT_API_KEY` = aapki YouTube Data API v3 key
     - `GEMINI_API_KEY` = aapki Gemini API key
   - **Edit code** mein jaakar `worker/worker.js` ka code paste karein aur **Deploy** dabayein.
2. **Apna Worker URL app mein daalein:**
   - `app/api-config.js` kholein aur `WORKER_URL` mein apna deployed link (jaise `https://saraswati-api.yourname.workers.dev`) paste karein.
3. **GitHub / App Update:**
   - `app/` folder ki files ko apne GitHub Pages repo mein upload/commit kar dein.
