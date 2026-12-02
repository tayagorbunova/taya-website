# taya-website

Taya Gorbunova's personal site, built with [Astro](https://astro.build).

## Running it

Needs Node 24 and pnpm.

    pnpm install
    pnpm dev

The site opens at http://localhost:3200. The lab, where new pieces are tried before they join the site, is at http://localhost:3200/lab and never ships to production.

`pnpm lint`, `pnpm check` and `pnpm build` run the same checks as CI.

## Updating the resume PDF

After changing the Resume page, open the Resume page in Chrome, print it with Destination set to Save as PDF and Headers and footers off, and save it over `public/taya-gorbunova-resume.pdf`.
