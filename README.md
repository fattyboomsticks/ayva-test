# Wealthra preview

A standalone preview of [Wealthra](https://www.wealthra.io/), an Australian Open Banking (CDR) budgeting and net-worth app. Built in Brisbane by a Chartered Accountant. Read-only access. 100+ Australian banks.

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

Bundled in `public/images/` from Wikimedia Commons. Each is CC BY-SA 4.0. Credits are repeated in the page footer.

| Place | Maker | File |
| --- | --- | --- |
| Uluṟu | Dietmar Rabich | [3688](https://commons.wikimedia.org/wiki/File:Petermann_Ranges_(AU),_Uluru-Kata_Tjuta_National_Park,_Uluru_--_2019_--_3688.jpg) |
| Trawool, Victoria | LBM1948 | [Victoria State 4](https://commons.wikimedia.org/wiki/File:Victoria_State_4.jpg) |
| Twelve Apostles | Dietmar Rabich | [1043](https://commons.wikimedia.org/wiki/File:Princetown_(AU),_Port_Campbell_National_Park,_Twelve_Apostles_--_2019_--_1043.jpg) |
| Dales Gorge, Karijini | Gypsy Denise | [Dales Gorge](https://commons.wikimedia.org/wiki/File:Karijini_National_Park,_Pilbara_Region,_Western_Australia,_Dales_Gorge_02.jpg) |
| Lake Gairdner | Sklewis51 | [Lake Gairdner, SA](https://commons.wikimedia.org/wiki/File:Lake_Gairdner,_SA.jpg) |

The Trawool coordinate shown on the page is the locality. That photograph is captioned Trawool and does not carry GPS. The other coordinates are rounded from each file’s embedded GPS.
