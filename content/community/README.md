# Community posts

Paste any public Instagram, TikTok, X, or Facebook URL into the matching card’s `url` field in `posts.json`.
Set `platform` to `instagram`, `tiktok`, `x`, or `facebook`, then fill `authorHandle`, `title`, `caption`, and `tags`.
Set `isPlaceholder` to `false` so the card goes live with a View link and an optional click-to-load embed.
Keep `url` empty and `isPlaceholder` true for sample slots so the site never ships a fake or broken post URL.
Rebuild or redeploy after editing; `/community` reads this file at build time.
