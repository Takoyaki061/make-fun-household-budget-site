// Page views for Hearth Ledger. Each view is a function of the store and
// returns an HTML string; main.js wires the controls up afterwards.
// All money is shown in dollars, all figures are the household's own data.

import { CATEGORY_COLORS, TIPS } from './data.js';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = (n) =>
  '$' + Math.round(n).toLocaleString('en-US');
const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

export function nav(active) {
  const link = (href, label) =>
    `<a href="${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<nav aria-label="Sections">
    ${link('#/', 'Dashboard')}
    ${link('#/transactions', 'Transactions')}
    ${link('#/budget', 'Budget planner')}
    ${link('#/goals', 'Savings goals')}
    ${link('#/insights', 'Insights')}
  </nav>`;
}

export function dashboard(store) {
  const { income, spent, saved, left, daysLeft } = store.monthTotals();
  const byCat = store.spendingByCategory();
  const slices = byCat.filter((c) => c.value > 0);
  const recent = store.transactions.slice(0, 6);
  const unpaid = store.bills.filter((b) => !b.paid);
  const goals = store.goals;
  const bars = store.budgets
    .filter((b) => b.category !== 'Savings')
    .map((b) => {
      const used = store.spentIn(b.category);
      const p = pct(used, b.planned);
      const over = used > b.planned;
      return `<li class="bar-row">
        <span class="bar-label">${esc(b.category)}</span>
        <span class="bar-track"><span class="bar-fill${over ? ' over' : ''}" style="width:${Math.min(p, 100)}%"></span></span>
        <span class="bar-fig">${money(used)} of ${money(b.planned)}${over ? ' — over by ' + money(used - b.planned) : ''}</span>
      </li>`;
    })
    .join('');
  const legend = slices
    .map(
      (s) => `<li><span class="dot" style="background:${s.color}"></span>${esc(s.category)} — ${money(s.value)}</li>`,
    )
    .join('');
  return `<section class="hero">
    <p class="kicker">November 2026 · ${esc(store.household.name)}</p>
    <h1>Left to spend: <strong>${money(left)}</strong></h1>
    <p class="hero-sub">Income ${money(income)} · spent ${money(spent)}, including ${money(saved)} moved to savings · ${daysLeft} days left in the month. At this pace the household finishes November about ${money(left)} ahead.</p>
    <p><a class="button" href="#/transactions">Add a transaction</a>
    <a class="button ghost" href="#/budget">Review the budget</a></p>
  </section>
  <div class="grid">
    <section class="card">
      <h2>Where November’s money went</h2>
      <canvas id="donut" width="300" height="300" role="img" aria-label="Donut chart of spending by category"></canvas>
      <ul class="legend">${legend}</ul>
    </section>
    <section class="card">
      <h2>Budget so far</h2>
      <ul class="bars">${bars}</ul>
      <p class="card-link"><a href="#/budget">Open the budget planner &rarr;</a></p>
    </section>
  </div>
  <div class="grid">
    <section class="card">
      <h2>Recent transactions</h2>
      <table>
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${recent.map((t) => txRow(t)).join('')}</tbody>
      </table>
      <p class="card-link"><a href="#/transactions">See all ${store.transactions.length} transactions &rarr;</a></p>
    </section>
    <section class="card">
      <h2>Bills still to pay</h2>
      <ul class="bills">${unpaid
        .map(
          (b) => `<li><span>${esc(b.name)}</span><span>${money(b.amount)} · due ${esc(b.due)}</span></li>`,
        )
        .join('')}</ul>
      <p class="muted">${money(unpaid.reduce((s, b) => s + b.amount, 0))} still due in November.</p>
      <h2>Savings goals</h2>
      <ul class="goals-mini">${goals
        .map(
          (g) => `<li><span>${esc(g.name)}</span><span>${money(g.saved)} of ${money(g.target)} (${pct(g.saved, g.target)}%)</span></li>`,
        )
        .join('')}</ul>
      <p class="card-link"><a href="#/goals">Open savings goals &rarr;</a></p>
    </section>
  </div>`;
}

export function txRow(t) {
  return `<tr>
    <td>${esc(t.date)}</td>
    <td>${esc(t.desc)}</td>
    <td>${esc(t.category)}</td>
    <td class="num ${t.kind === 'in' ? 'in' : 'out'}">${t.kind === 'in' ? '+' : '−'}${money(t.amount)}</td>
  </tr>`;
}

export function transactionsPage(store) {
  const cats = store.categories();
  const filter = store.filter;
  const shown = store.transactions.filter(
    (t) => filter === 'All' || t.category === filter,
  );
  const totalOut = shown.filter((t) => t.kind === 'out').reduce((s, t) => s + t.amount, 0);
  const totalIn = shown.filter((t) => t.kind === 'in').reduce((s, t) => s + t.amount, 0);
  return `<h1>Transactions</h1>
  <p class="lede">Every dollar in and out for November 2026. Add a transaction and the dashboard, budget bars and charts update at once.</p>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date <input name="date" value="Nov 26" required></label>
      <label>What <input name="desc" placeholder="e.g. Weekly shop — GreenMart" required></label>
      <label>Category
        <select name="category">${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select>
      </label>
      <label>Amount ($) <input name="amount" type="number" min="1" step="1" placeholder="45" required></label>
      <label>Type
        <select name="kind"><option value="out">Spending</option><option value="in">Income</option></select>
      </label>
      <button class="button" type="submit">Add transaction</button>
    </form>
    <p class="muted" id="tx-note">Saved on this device only — nothing leaves the browser.</p>
  </section>
  <section class="card">
    <h2>November ledger <span class="muted">(${shown.length} shown)</span></h2>
    <p class="filter-row">Filter:
      ${['All', ...cats].map((c) => `<button class="chip${filter === c ? ' on' : ''}" data-filter="${esc(c)}">${esc(c)}</button>`).join('')}
    </p>
    <table>
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${shown.map((t) => `<tr>
        <td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td>${esc(t.category)}</td>
        <td class="num ${t.kind === 'in' ? 'in' : 'out'}">${t.kind === 'in' ? '+' : '−'}${money(t.amount)}</td>
        <td><button class="del" data-del="${esc(t.id)}" aria-label="Delete ${esc(t.desc)}">Delete</button></td>
      </tr>`).join('')}</tbody>
      <tfoot><tr><td colspan="3">Totals for this view</td>
        <td class="num">+${money(totalIn)} / −${money(totalOut)}</td><td></td></tr></tfoot>
    </table>
  </section>`;
}

export function budgetPage(store) {
  const { income, spent } = store.monthTotals();
  const plannedTotal = store.budgets.reduce((s, b) => s + b.planned, 0);
  const rows = store.budgets
    .map((b) => {
      const used = b.category === 'Savings' ? store.savedAmount() : store.spentIn(b.category);
      const p = pct(used, b.planned);
      const over = used > b.planned;
      const left = b.planned - used;
      return `<tr>
        <td><strong>${esc(b.category)}</strong><br><span class="muted">${esc(b.note)}</span></td>
        <td class="num"><label class="sr" for="plan-${esc(b.category)}">Planned amount for ${esc(b.category)}</label>
          <input class="plan-input" id="plan-${esc(b.category)}" data-plan="${esc(b.category)}" type="number" min="0" step="10" value="${b.planned}"></td>
        <td class="num">${money(used)}</td>
        <td class="num ${over ? 'over-text' : ''}">${over ? 'Over by ' + money(-left) : money(left) + ' left'}</td>
        <td><span class="bar-track small"><span class="bar-fill${over ? ' over' : ''}" style="width:${Math.min(p, 100)}%"></span></span> ${p}%</td>
      </tr>`;
    })
    .join('');
  return `<h1>Budget planner</h1>
  <p class="lede">November’s plan totals ${money(plannedTotal)} against ${money(income)} of income — ${money(income - plannedTotal)} unassigned, kept as a buffer. Edit any planned amount and press Enter; the totals and the dashboard update.</p>
  <section class="card">
    <table class="plan">
      <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Used</th><th class="num">Status</th><th>Progress</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td>Total planned</td><td class="num">${money(plannedTotal)}</td>
        <td class="num">${money(spent)}</td><td class="num">${money(income - spent)} left overall</td><td></td></tr></tfoot>
    </table>
    <p class="muted">Tip: a category running over is not a failure — move money from a category with slack, and the plan stays honest. Groceries are $26 over this month; fun &amp; streaming has $58 of slack.</p>
  </section>
  <section class="card">
    <h2>How the plan is built</h2>
    <ol class="how">
      <li><strong>Essentials first:</strong> housing, utilities, groceries and transport take $2,780 — 41% of income.</li>
      <li><strong>Savings on payday:</strong> $900 moves out the day pay lands, before spending starts.</li>
      <li><strong>Fun money stays:</strong> $120 for films, games and streaming, so the plan feels livable.</li>
      <li><strong>A buffer remains:</strong> $2,350 unassigned for the unexpected — a flat tyre, a school trip. What is left at month end rolls into the car fund.</li>
    </ol>
  </section>`;
}

export function goalsPage(store) {
  const totalSaved = store.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = store.goals.reduce((s, g) => s + g.target, 0);
  const cards = store.goals
    .map((g) => {
      const p = pct(g.saved, g.target);
      const done = g.saved >= g.target;
      return `<article class="goal card">
        <h2>${esc(g.name)}</h2>
        <p class="goal-fig"><strong>${money(g.saved)}</strong> of ${money(g.target)} — ${p}%</p>
        <span class="bar-track"><span class="bar-fill" style="width:${Math.min(p, 100)}%"></span></span>
        <p>${esc(g.note)}</p>
        ${done
          ? '<p class="done">✓ Goal reached</p>'
          : `<form class="add-form" data-goal="${esc(g.id)}">
              <label>Add to this goal ($) <input name="amount" type="number" min="1" step="5" placeholder="25" required></label>
              <button class="button" type="submit">Add money</button>
            </form>`}
      </article>`;
    })
    .join('');
  return `<h1>Savings goals</h1>
  <p class="lede">${money(totalSaved)} saved toward ${money(totalTarget)} of goals — ${pct(totalSaved, totalTarget)}% of the way there. Every goal is a real target this household is working toward, with the money already set aside.</p>
  <div class="grid goals">${cards}</div>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-grid">
      <label>Goal name <input name="name" placeholder="e.g. New washing machine" required></label>
      <label>Target ($) <input name="target" type="number" min="1" step="10" placeholder="600" required></label>
      <label>Already saved ($) <input name="saved" type="number" min="0" step="10" value="0" required></label>
      <button class="button" type="submit">Create goal</button>
    </form>
  </section>`;
}

export function insightsPage(store) {
  const byCat = store.spendingByCategory();
  const rows = byCat
    .map((c) => `<tr><td><span class="dot" style="background:${c.color}"></span>${esc(c.category)}</td>
      <td class="num">${money(c.value)}</td><td class="num">${c.share}%</td></tr>`)
    .join('');
  const biggest = byCat[0];
  return `<h1>Insights</h1>
  <p class="lede">Six months of income against spending, and what November’s numbers actually say. The household has spent less than it earned in every one of the last six months.</p>
  <section class="card">
    <h2>Income vs spending — June to November</h2>
    <canvas id="bars" width="640" height="260" role="img" aria-label="Bar chart of monthly income and spending"></canvas>
    <p class="muted">November is the strongest month yet: $6,850 in, $3,782 out, a $3,068 surplus — helped by the market stall’s $280 and a quiet week for transport.</p>
  </section>
  <div class="grid">
    <section class="card">
      <h2>November by category</h2>
      <table>
        <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="muted">Biggest slice: ${esc(biggest.category)} at ${money(biggest.value)} (${biggest.share}% of spending).</p>
    </section>
    <section class="card">
      <h2>Four habits that work</h2>
      ${TIPS.map((t) => `<h3>${esc(t.title)}</h3><p>${esc(t.body)}</p>`).join('')}
    </section>
  </div>`;
}

export function missing() {
  return `<h1>Not found</h1>
  <p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
