# TheWeb — Digital Design & Development Agency

**Tagline:** Extraordinary Websites. Accessible Prices.

## Local Development

```bash
npm install
npm run dev
```

The server runs on port `3000` (`http://localhost:3000`) via `server.ts`, serving the React + Vite frontend and `/api/enquiries` + `/api/estimates` endpoints.

## Production Build

```bash
npm run build
npm run start
```

## Environment Variables

See `.env.example`:
- `ENQUIRY_WEBHOOK_URL` (optional): Forward validated contact and cost estimator submissions to an external webhook URL in addition to local server recording (`data/submissions.json`).

## Vercel Deployment

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` automatically configures SPA fallback rewrites for all client routes (`/services/*`, `/demos/*`, `/estimate`, `/contact`, etc.).
4. If deploying the Express `/api/*` endpoints as serverless functions on Vercel, place handlers in `/api/` or deploy via Node/Cloud Run (`npm run start`).
