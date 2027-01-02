# The GSP Hub content

Automated routines can add listings and guides by dropping Markdown files into this folder. Files that start with `_` are ignored by the site.

## Directory entries

Copy `directory/_TEMPLATE.md` into one of:

- `directory/breeders-rescues/`
- `directory/trainers-clubs/`
- `directory/events/`
- `directory/gear-supplies/`
- `directory/health-training/`

Required frontmatter: `title`, `slug`, `category`, `summary`, `audience`.

`audience` is `owners` (everyday pet households), `field` (hunt, trial, breed, rescue), or `both`.

Rules:

- Use `isPlaceholder: true` for unverified local or regional samples.
- Do not invent phone numbers, emails, or street addresses.
- Breeders & Rescues should include `region`: Southeast, Midwest, Northeast, West, Southwest, or National.
- Gear listings may include `affiliateUrl`, `priceRange`, and `bestFor`.

## Guides

Copy `guides/_TEMPLATE.md` into `guides/`. Include `quickAnswer`, `faq`, and `audience` (`owners`, `field`, or `both`) in frontmatter so the page can render the summary box, FAQPage JSON-LD, and audience filters.

Translated guides live in `guides/de/`, `guides/fr/`, `guides/es/`, and `guides/it/` with the same filename and slug as the English original. If a translation is missing, the English file is used as a fallback.

## Reviews

Copy a published review or `reviews/_TEMPLATE-hands-on.md` into `reviews/`. Files that start with `_` are ignored.

Required frontmatter: `title`, `slug`, `category`, `reviewType` (`hands-on` | `researched` | `reader`), `audience` (`owners` | `field` | `both`), `products`, disclosure fields, `updated`, and `sources`.

`audience` uses the same values as guides and directory listings: `owners` (everyday pet households), `field` (hunt, trial, breed, rescue), or `both`.

Rules:

- Never invent hands-on results, reviewers, quotes, star ratings, prices, or statistics.
- Use `editorRating` only on a real `hands-on` review.
- Leave `affiliateUrl` as `null` until a real affiliate link exists.
- Hands-on pages stay hidden unless `NEXT_PUBLIC_HANDS_ON_REVIEWS_ENABLED=true`.
- Translated researched reviews live in `reviews/de/`, `reviews/fr/`, `reviews/es/`, and `reviews/it/` with the same filename and slug as the English original.

## Community posts

Curated Instagram, TikTok, X, and Facebook cards live in `community/posts.json`. See `community/README.md` for the five-line paste-a-URL workflow.

## Merch

Apparel and digital products live in `merch/products.ts`, not Markdown. Set `stripePaymentLinkUrl` when a Stripe Payment Link exists. Leave it `null` to keep the waitlist fallback.
