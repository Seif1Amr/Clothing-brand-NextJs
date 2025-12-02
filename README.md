# SAFE. — Clothing (Next.js)

This is a minimal Next.js (App Router) scaffold for the clothing brand **SAFE.**

Key points:

- App Router-based project (`app/` directory).
- Tailwind CSS for styling.
- No authentication — browse and purchase UI is public.
- Place your product images named `1.jpeg` through `18.jpeg` in `public/assets/images/`.
  - I also created `assets/images/` per your request, but the runtime uses `public/assets/images/` so the images will be served from `/assets/images/{id}.jpeg`.

Run locally:

```powershell
pnpm install
pnpm dev
```

Or with npm:

```powershell
npm install
npm run dev
```
