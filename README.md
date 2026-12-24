# hopechat.chat

The HopeChat website: one landing page, the legal pages, help, account deletion, download and group invites. English at `/`, Bangla at `/bn/`. No packages to install.

- `npm run build` makes the site in `dist/`. Vercel runs this by itself.
- `npm run preview` opens it on http://localhost:4173 (forms are never sent from there).
- Text is in `site/landing.mjs` and `site/pages.mjs`; look and behaviour in `static/`.
- When the iPhone app is live, put its link in `APP_STORE` in `site/config.mjs`.
- `static/.well-known/` lets phones open invite links in the app. Keep it.
