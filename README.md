# Hearth Ledger — household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Takoyaki061/make-fun-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Takoyaki061/make-fun-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Entry for the make.fun bounty [best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457): make the best household budget site.

## What it is

Hearth Ledger is a working household budget site for a fictional household — the Marlowes, two adults and one child — with realistic November 2026 figures. It is plain static files under `app/`: no build step, no network requests, no libraries. It works in desktop Chrome and on a phone.

## Pages (all reached by links)

- **Dashboard** (`#/`): money left to spend, a donut chart of spending by category, budget progress bars, recent transactions, bills still to pay, savings goals at a glance.
- **Transactions** (`#/transactions`): the full November ledger, filterable by category, with a working add-transaction form and delete buttons. Everything added is saved on the device (localStorage) and updates the dashboard, budget and charts.
- **Budget planner** (`#/budget`): per-category planned amounts you can edit in place, with used / left / over status and progress bars, plus how the plan is built.
- **Savings goals** (`#/goals`): four goals with progress bars, add-money forms, and a form to start a new goal.
- **Insights** (`#/insights`): six months of income vs spending as a bar chart, a category breakdown, and four money habits that work for this household.

## Files

- `app/index.html` — page shell, header, footer, navigation
- `app/style.css` — the whole look: warm paper, deep green, terracotta
- `app/data.js` — the household's seed data (income, budgets, goals, bills, transactions, tips)
- `app/charts.js` — donut and bar charts drawn on canvas, in code
- `app/views.js` — one function per page
- `app/main.js` — routing, state, and wiring for every control
- `main.ts` — hands the site in: copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Run it

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

## License

MIT — see `LICENSE`.
