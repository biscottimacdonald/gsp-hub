# The GSP Hub

The GSP Hub is a Next.js App Router site for German Shorthaired Pointer owners and enthusiasts. It includes a Markdown directory, practical guides, GSP gear and food reviews, a From the Field community wall, a merch storefront with waitlist fallback, a newsletter, and contact/sponsor intake.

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

1. Create a Resend account, verify a sending domain, and create a segment for newsletter contacts.
2. Set:
   - `RESEND_API_KEY`
   - `RESEND_AUDIENCE_ID` — this env name is unchanged, but the value is a Resend **segment** ID
   - `RESEND_FROM_EMAIL`
   - `CONTACT_TO_EMAIL` for the contact form inbox
   - `RESEND_REPLY_TO` (optional) — reply-to address for the welcome email. Defaults to `hello@thegsphub.com` when unset. The contact form still uses the submitter's address as reply-to.
   - `NEWSLETTER_UNSUBSCRIBE_SECRET` (optional) — HMAC secret for unsubscribe links. If unset, the app derives a secret from `RESEND_API_KEY`.
3. Newsletter signups go through `POST /api/newsletter` and `lib/newsletter.ts`. New contacts are created with `segments: [{ id: RESEND_AUDIENCE_ID }]`. If the contact already exists, the app adds them to that segment and resubscribes them only when they submit the signup form again.
4. Contact inquiries go through `POST /api/contact` and `lib/contact.ts`. Reader review submissions go through `POST /api/reviews` and the same Resend contact settings. They are emailed for editorial review and are not auto-published.
5. The welcome email HTML and plain text live in `lib/emails/welcome.ts`. Preview it on `/newsletter`. The shared CAN-SPAM footer lives in `lib/emails/footer.ts` and reads the postal address from `lib/site.ts`.
6. Welcome emails include a signed `/unsubscribe` link plus `List-Unsubscribe` / `List-Unsubscribe-Post` headers that point at `POST /api/unsubscribe`. A valid token marks the Resend contact as `unsubscribed: true`.

If those variables are missing, the forms return an error and ask the visitor to try again later. They do not pretend a live email was sent.

### Newsletter broadcasts

This repo does not include a separate newsletter HTML template. If you send broadcasts from the Resend dashboard or Broadcasts API, the template footer must include Resend's unsubscribe placeholder:

```html
<a href="{{{RESEND_UNSUBSCRIBE_URL}}}">Unsubscribe</a>
```

Use the same publisher line as the welcome email: The GSP Hub is published by Harbor Intelligence Group, LLC, 7901 4th St. N #27645, St. Petersburg, FL 33702. Also link to https://thegsphub.com.

To switch the newsletter to Beehiiv later, keep `subscribeToNewsletter()` as the public function and replace the Resend implementation in `lib/newsletter.ts`. Optional `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID` are already documented in `.env.example`.

## Merch on/off switch

Merch is hidden by default. `MERCH_ENABLED` in `lib/merch.ts` is true only when `NEXT_PUBLIC_MERCH_ENABLED` is exactly `"true"`.

When the switch is off:

- Header and footer omit the Merch link.
- The homepage merch and digital-products section is hidden.
- Guide pages omit links to `/merch`.
- Welcome emails omit the merch link.
- `/sitemap.xml` excludes `/merch` and `/merch/*`.
- `/merch` and `/merch/[slug]` redirect temporarily (307) to `/`.

To show merch again, set `NEXT_PUBLIC_MERCH_ENABLED=true` and rebuild. No other code change is required.

## Hands-on reviews on/off switch

Hands-on reviews stay hidden by default. `HANDS_ON_REVIEWS_ENABLED` in `lib/hands-on-reviews.ts` is true only when `NEXT_PUBLIC_HANDS_ON_REVIEWS_ENABLED` is exactly `"true"`.

When the switch is off:

- `/reviews` lists researched buyer's guides and any published reader reviews only.
- Category filters, type filters, and counts exclude hands-on reviews.
- The "Tested by The GSP Hub" badge and filter are not shown.
- `/sitemap.xml` excludes hands-on `/reviews/[slug]` URLs.
- Hands-on review JSON-LD is not emitted.
- A hands-on `/reviews/[slug]` URL redirects temporarily (307) to `/reviews`.
- `/reviews` and `/reviews/methodology` omit the hands-on review type.

Researched buyer's guides and the reader review submission form stay available in both states.

To show hands-on reviews, set `NEXT_PUBLIC_HANDS_ON_REVIEWS_ENABLED=true` and rebuild. No other code change is required.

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

If a Payment Link is missing, the product page shows **Coming soon** and a newsletter signup, which posts to `/api/newsletter` with a merch waitlist tag.

## Languages

English stays on the current unprefixed URLs. German, French, Spanish, and Italian use `/de`, `/fr`, `/es`, and `/it` prefixes.

- UI strings live in `messages/{locale}.json`.
- Translated guides live in `content/guides/{locale}/`.
- Translated researched reviews live in `content/reviews/{locale}/`.
- Directory listing bodies, events, newsletter emails, `/privacy`, and `/terms` stay in English. Localized pages add a short note where needed.
- On a first visit to an English URL, the site may redirect with 307 from the `Accept-Language` header. The `NEXT_LOCALE` cookie stores the visitor's choice, including English.
- Crawlers and requests without `Accept-Language` stay on English.

## Project map

- `/` homepage
- `/owners` everyday-owner landing page
- `/field` hunt, trial, breed, and rescue landing page
- `/directory`, `/directory/[category]`, `/directory/[category]/[slug]`
- `/guides`, `/guides/[slug]`
- `/reviews`, `/reviews/[slug]`, `/reviews/methodology`
- `/community` — From the Field curated social posts
- `/merch`, `/merch/[slug]`, `/merch#digital-products`
- `/newsletter`
- `/unsubscribe`
- `/about`
- `/contact` and `/contact#sponsor`
- `/privacy`, `/terms`
- `/sitemap.xml`, `/robots.txt`

## Editorial notes

National organizations such as GSPCA, NAVHDA, AKC Hunting Tests, and OFA use general public descriptions. Remaining gear entries are marked **General gear guide**. Affiliate and sponsor relationships are disclosed on the site and on `/about`. Privacy and terms notices live at `/privacy` and `/terms`.
