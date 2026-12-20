# The GSP Hub content

Automated routines can add listings and guides by dropping Markdown files into this folder. Files that start with `_` are ignored by the site.

## Directory entries

Copy `directory/_TEMPLATE.md` into one of:

- `directory/breeders-rescues/`
- `directory/trainers-clubs/`
- `directory/events/`
- `directory/gear-supplies/`
- `directory/health-training/`

Required frontmatter: `title`, `slug`, `category`, `summary`.

Rules:

- Use `isPlaceholder: true` for unverified local or regional samples.
- Do not invent phone numbers, emails, or street addresses.
- Breeders & Rescues should include `region`: Southeast, Midwest, Northeast, West, Southwest, or National.
- Gear listings may include `affiliateUrl`, `priceRange`, and `bestFor`.

## Guides

Copy `guides/_TEMPLATE.md` into `guides/`. Include `quickAnswer` and `faq` in frontmatter so the page can render the summary box and FAQPage JSON-LD.

## Community posts

Curated Instagram, TikTok, X, and Facebook cards live in `community/posts.json`. See `community/README.md` for the five-line paste-a-URL workflow.

## Merch

Apparel and digital products live in `merch/products.ts`, not Markdown. Set `stripePaymentLinkUrl` when a Stripe Payment Link exists. Leave it `null` to keep the waitlist fallback.
