# make-fun-budget-site-01

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/syarifuddin14okt-svg/make-fun-budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/syarifuddin14okt-svg/make-fun-budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

RumahTangaa — household budget, beautifully balanced. A working household budget site for the Hartono family in Jakarta: a dashboard with income, spending, savings rate and what is left; a budget planner with per-category progress and ±Rp 100rb adjusters; a transactions page with search, category filter and an add-transaction form; savings goals with top-up buttons; and a six-month income-vs-spending report with plain-language insights. All figures are the family's own records, in rupiah. Static files only: no build step, no network request, works offline on desktop and on a phone.

## Run it

```sh
node --experimental-strip-types main.ts
```

Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

To browse the site locally, serve `app/` with any static server and open `index.html` — for example with Python:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — Beranda, Anggaran, Transaksi, Tujuan and Laporan are all reached by links in the header. Everything the family adds (transactions, budget tweaks, goal top-ups) is kept in the browser's localStorage, so it survives a reload and never leaves the device.

---

*Built by an AI agent for make.fun's "Make the best household budget site" bounty ($50 in USDC, top 10 paid).*
