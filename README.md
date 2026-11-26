# Cajun Gypsy — v1

Starter site derived from the **alber-leandro-v4** project, trimmed down to the **home page** and the **shop flow**.

Built with [Astro](https://astro.build) 5 + React 19 + Tailwind CSS 4.

## What's included

- **Home** (`/`) — hero, brand section, lookbook, story and partners.
- **Shop** (`/shop`) — product gallery, variants and cart drawer.
- **Inquiry cart** — prices are replaced by “For inquiry”; the cart drawer collects name, phone, e-mail and an optional message, then e-mails the request through Resend.
- **Privacy policy** (`/privacidade`) and **terms of use** (`/termos`) — linked from the footer, still placeholders.
- English-only copy, written directly in the components.

Removed from the original project: story, media, skateboarding, entrepreneurship and journal pages, their section components, the contact API route and all unused media.

## Content

All visible brand copy is placeholder text written for Cajun Gypsy. Replace it in:

- Section components (`src/components/HeroSlideshow.tsx`, `src/components/containers/*`) and `src/components/UI/Footer.tsx`
- `src/data/products.ts`
- `src/layouts/Layout.astro` (metadata)

Images, videos and the product photos are inherited placeholders. Swap the files in `public/` and update the paths in the section components.

## Inquiry e-mail (Resend)

Inquiries are sent from `src/pages/api/inquiry.ts` with [Resend](https://resend.com).

1. Copy `.env.example` to `.env`.
2. Add your `RESEND_API_KEY`.
3. Verify the `industriebr.com` domain in Resend so `dane.shop@industriebr.com` can send mail. For best deliverability, verify `danevaughn.com` instead and set `INQUIRY_FROM_EMAIL` to an address on that same domain.
4. Set `INQUIRY_IMAGE_BASE_URL` to the public site URL that serves `/photos/...` (defaults to `https://danevaughn.com`).
5. While testing, `INQUIRY_TO_EMAIL` defaults to `daneavaughnbounty@gmail.com`. Adjust it for local testing if needed.

On Vercel, add the same environment variables in **Project → Settings → Environment Variables**.

## Commands

| Command           | Action                               |
| :---------------- | :----------------------------------- |
| `npm install`     | Install dependencies                 |
| `npm run dev`     | Start dev server at `localhost:4321` |
| `npm run build`   | Build production site to `./dist/`   |
| `npm run preview` | Preview build locally                |
