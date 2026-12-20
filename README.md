# The GSP Hub

The GSP Hub is a Next.js App Router site for German Shorthaired Pointer owners and enthusiasts. It includes a Markdown directory, practical guides, a From the Field community wall, a merch storefront with waitlist fallback, a newsletter, and contact/sponsor intake.

This v1 skeleton is ready to deploy on Vercel.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Markdown content in `content/` (`gray-matter` + `remark` / `remark-html`)
- Vercel Analytics
- Resend-ready newsletter and contact APIs
- Stripe Payment Link fields with Coming Soon / waitlist fallback

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npx tsc --noEmit
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the Vercel dashboard.
3. Framework preset: Next.js. Build command: `npm run build`. Output: default.
4. Add the environment variables from `.env.example`.
5. Set `NEXT_PUBLIC_SITE_URL` to the production domain, for example `https://your-domain.com`.
6. Deploy.

Vercel Analytics starts collecting after the project is deployed with `@vercel/analytics` mounted in the root layout.

## Add directory or guide entries

Content is plain Markdown with YAML frontmatter so a bot or editor can add files without touching React.

1. Copy `content/directory/_TEMPLATE.md` or `content/guides/_TEMPLATE.md`.
2. Save the new file in the matching folder. Do not start the filename with `_`.
3. Keep `slug` unique within that folder.
4. For unverified local listings, set `isPlaceholder: true` and omit contact details.
5. Rebuild or redeploy. Counts, sitemap entries, and pages are generated from the files.

See `content/README.md` for folder names and field notes.

## Wire up Resend

1. Create a Resend account, verify a sending domain, and create an audience.
2. Set:
   - `RESEND_API_KEY`
   - `RESEND_AUDIENCE_ID`
   - `RESEND_FROM_EMAIL`
   - `CONTACT_TO_EMAIL` for the contact form inbox
3. Newsletter signups go through `POST /api/newsletter` and `lib/newsletter.ts`.
4. Contact inquiries go through `POST /api/contact` and `lib/contact.ts`.
5. The welcome email HTML and plain text live in `lib/emails/welcome.ts`. Preview it on `/newsletter`.

If those variables are missing, the forms still succeed in an honest preview mode. They do not pretend a live email was sent.

To switch the newsletter to Beehiiv later, keep `subscribeToNewsletter()` as the public function and replace the Resend implementation in `lib/newsletter.ts`. Optional `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID` are already documented in `.env.example`.

## Wire up Stripe and print-on-demand

Merch lives in `content/merch/products.ts`.

Each apparel product includes:

- `podProvider` (`printful`, `printify`, `shopify`, or `unassigned`)
- `podSku`
- `stripePaymentLinkUrl`
- `status`, `category`, `sizes`, `colors`, `designNotes`

Digital products use the same Payment Link + waitlist pattern.

To go live:

1. Create the product in Printful, Printify, or Shopify.
2. Create a Stripe Payment Link for that product.
3. Paste the HTTPS Payment Link into `stripePaymentLinkUrl`.
4. Optionally set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` for future Checkout work.

If a Payment Link is missing, the product page shows **Coming Soon — Join Drop Waitlist**, which posts to `/api/newsletter` with a merch waitlist tag.

## Project map

- `/` homepage
- `/directory`, `/directory/[category]`, `/directory/[category]/[slug]`
- `/guides`, `/guides/[slug]`
- `/community` — From the Field curated social posts
- `/merch`, `/merch/[slug]`, `/merch#digital-products`
- `/newsletter`
- `/about`
- `/contact` and `/contact#sponsor`
- `/sitemap.xml`, `/robots.txt`

## Editorial notes

National organizations such as GSPCA, NAVHDA, AKC Hunting Tests, and OFA use general public descriptions. Sample local listings are marked **Starter Listing — Verification Pending**. Affiliate and sponsor relationships are disclosed on the site and on `/about`.
