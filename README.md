# Martin's Exquizite Granite website

Company website built with Next.js (App Router), React and TypeScript. Styling is plain CSS modules.

## Run it

```
npm install
npm run dev        # http://localhost:3000
npm run build
npm run test:e2e   # after a build: links, forms, email delivery, menus and layouts
```

## Before going live

Set these on Vercel under Project > Settings > Environment Variables, then redeploy. `.env.example` explains each one.

| Setting | What it does |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Lets the quote and contact forms send email to the address in `src/data/site.ts`. Until all are set, the forms cannot be emailed and offer WhatsApp or a call instead. |
| `NEXT_PUBLIC_SITE_URL` | The public web address, used by search engines and link previews. |

## Change the content

| To change | Edit |
| --- | --- |
| Phone numbers, WhatsApp number, email, address, registration details, menu | `src/data/site.ts` |
| Products | `src/data/products.ts` |
| Colours in the stone gallery | `src/data/stones.ts` |
| Services | `src/data/services.ts` |
| Projects and the ideas gallery | `src/data/projects.ts` |
| Colours, type and spacing | `src/app/globals.css` |

### Add a completed project

1. Put the photograph in `src/assets/company`.
2. Add an entry to `companyProjects` in `src/data/projects.ts`.

Photographs in `src/assets/photos` and `src/assets/stone` are royalty-free images from Unsplash, listed in `src/assets/PHOTO-SOURCES.md`.
They are illustrative. Never list one under `companyProjects`, and set `ownWork: true` in `src/data/services.ts` only for photographs of Martin's own work.
