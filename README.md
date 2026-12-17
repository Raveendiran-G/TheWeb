# TheWeb — Digital Design & Development Agency

**Tagline:** Extraordinary Websites. Accessible Prices.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4**, featuring GSAP & ScrollTrigger, Lenis smooth scrolling, Motion transitions, a radial circular dark/light theme transition, an interactive 7-step cost estimator, and 6 independent live sample websites.

---

## Project Structure

```text
├── api/                     # Vercel Serverless Functions (/api/health, /api/enquiries, /api/estimates)
├── public/                  # Static files (robots.txt, sitemap.xml)
├── src/
│   ├── assets/              # Bundled photography & image module (demoImages.ts)
│   ├── components/          # Reusable UI, Hero 3D stage, DemoShell, Navbar, Footer
│   ├── config/              # Editable pricing plans, estimator tiers & contact config (siteConfig.ts)
│   ├── context/             # ThemeContext with View Transitions circular reveal
│   ├── data/                # Services, concept work, demos & FAQ datasets
│   ├── pages/               # Main agency pages & 6 independent demo sites (pages/demos/*)
│   ├── App.tsx              # Client router, Lenis & route metadata
│   ├── index.css            # Tailwind v4 theme variables & View Transition styles
│   └── main.tsx             # React entry point
├── index.html               # HTML shell, Google Fonts & SEO / Open Graph metadata
├── package.json             # Dependencies & scripts (Node >= 20)
├── package-lock.json        # Reproducible npm lockfile
├── server.ts                # Optional local/Node Express + Vite server
├── tsconfig.json            # TypeScript configuration
├── vercel.json              # Vercel SPA fallback rewrite (preserving /api/* routes)
└── vite.config.ts           # Vite & Tailwind CSS plugin configuration
```

---

## Local Development

Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

The local development server runs on `http://localhost:3000` via `server.ts`, serving both the React + Vite frontend and `/api/enquiries` + `/api/estimates` endpoints.

To build for production locally:

```bash
npm run build
```

---

## GitHub & Vercel Deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: TheWeb agency website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

`.gitignore` excludes `node_modules/`, `dist/`, `.next/`, `.vercel/`, `.env`, `.env.local`, `.env.*.local`, and `data/`.

### 2. Deploy on Vercel

1. Go to [Vercel](https://vercel.com/new) and import your GitHub repository.
2. Verify the project settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./` (the folder containing `package.json`)
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` automatically configures SPA fallback rewrites (`"/((?!api/).*)" -> "/index.html"`) so all internal routes (`/services/*`, `/demos/*`, `/pricing`, `/estimate`, `/about`, `/contact`, `/privacy`, `/terms`) resolve cleanly without 404 errors on refresh.

### 3. Configuring Live Form Delivery on Vercel

The `/contact` and `/estimate` forms submit to `/api/enquiries` and `/api/estimates` (Vercel Serverless Functions in `/api/`). Because Vercel serverless functions do not have persistent disk storage, configure **at least one** delivery option in **Vercel → Project Settings → Environment Variables**:

- **Option A — Webhook (Formspree / Make / Zapier / Slack / Custom):**
  - `ENQUIRY_WEBHOOK_URL=https://...`
- **Option B — Resend Email API:**
  - `RESEND_API_KEY=re_...`
  - `CONTACT_TO_EMAIL=you@yourdomain.com`
  - `RESEND_FROM_EMAIL=TheWeb <noreply@yourdomain.com>` (optional, defaults to Resend onboarding sender)

If neither service is configured on Vercel, the API returns HTTP `503` instead of faking delivery, and the UI surfaces pre-filled WhatsApp and Email links so visitors can still reach you directly.

---

## Customising Contact Details & Pricing

Edit `/src/config/siteConfig.ts` to update:
- Email address, phone number, WhatsApp number, and social media URLs
- Pricing tiers (`Essential`, `Business`, `Advanced`) and disclaimer
- Interactive Cost Estimator base prices, multipliers, and add-ons
