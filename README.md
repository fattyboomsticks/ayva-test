# Wealthra preview

A standalone preview of [Wealthra](https://www.wealthra.io/), an Australian Open Banking (CDR) budgeting and net-worth app. Built in Brisbane by a Chartered Accountant. Read-only access. 100+ Australian banks.

The landing page is five sections: a live product demo, an Open Banking band, who it’s for, an FAQ, and a footer wordmark. `Our Story` and `Pricing` are hash routes (`#/our-story`, `#/pricing`) so GitHub Pages refreshes do not 404. Type is Space Grotesk, with Syne for display lines and the wordmark.

Budgeter is free and needs no card. Investor and Planner are 14-day free trials. The households, balances, and curves in the demo are illustrative samples — not customers, Wealthra statistics, or advice.

## Run

```bash
npm install
npm run dev
npm run build
```

## Deploy

`vite.config.ts` sets `base: './'` so built assets resolve on GitHub Pages (`https://fattyboomsticks.github.io/ayva-test/`) and at a domain root on Vercel.

Pushing to `main` runs [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Photographs

Bundled in `public/images/` from Wikimedia Commons. Credits are repeated in the page footer.

| Use | Maker | Licence | File |
| --- | --- | --- | --- |
| Our story, Uluṟu | Dietmar Rabich | CC BY-SA 4.0 | [3688](https://commons.wikimedia.org/wiki/File:Petermann_Ranges_(AU),_Uluru-Kata_Tjuta_National_Park,_Uluru_--_2019_--_3688.jpg) |
| Footer wordmark, drought-cracked soil | CSIRO | CC BY 3.0 | [ScienceImage 607](https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_607_Effects_of_Drought_on_the_Soil.jpg) |

The cycling bank pill uses the logo files in `public/bank-logos/`.
