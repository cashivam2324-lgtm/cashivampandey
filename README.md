# Shivam Pandey & Company — Website

Marketing site for Shivam Pandey & Company, Chartered Accountants. Built with
Next.js (App Router), Tailwind CSS, shadcn/ui, Lucide icons and Motion.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the firm's content

Almost everything text-based — firm name, phone numbers, email, team members,
and the services list — lives in one file:

**[`src/lib/site-config.ts`](src/lib/site-config.ts)**

Change a name, phone number or service there and it updates everywhere on
the site automatically (navbar, footer, home, services, team, contact).

A few things to fill in when you're ready:

- **Office address** — not included yet (none was provided). Add it to
  `firm` in `site-config.ts` and to the Contact page once you have one.
- **Team member roles/bios** — `Ananya Pandey`'s title is a generic
  placeholder ("Associate"); update it in `site-config.ts` to their actual
  role.
- **ICAI membership numbers / firm registration number**, if you want them
  displayed — currently the site only says "ICAI-qualified" generically.

## Structure

- `src/app/` — one folder per page (`/`, `/about`, `/services`, `/team`,
  `/contact`)
- `src/components/layout/` — navbar and footer
- `src/components/ui/` — shadcn/ui components
- `src/components/seal.tsx` — the circular firm-seal graphic used on the
  hero, About page and footer
- `src/app/globals.css` — color and font tokens

## Contact channels

The "Call Now" / "WhatsApp Us" / email buttons are plain links (`tel:`,
`https://wa.me/…`, `mailto:`) — there's no backend or contact-form server to
maintain. If you later want a real contact form that emails submissions,
that needs a small API route plus an email service (e.g. Resend) — ask
whoever maintains this site to add it.

## Build & deploy

```bash
npm run build
npm run start   # serve the production build locally
```

The site is a static-friendly Next.js app — it deploys cleanly to Vercel,
or any Node host that can run `next start`.
