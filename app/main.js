// Hearth Ledger: routing, state and wiring.
// The site is a single page with hash routes; state lives in memory and is
// saved to localStorage, so added transactions and edited budgets survive
// a reload. Nothing is fetched from the network.

import { BILLS, BUDGETS, CATEGORY_COLORS, GOALS, HISTORY, HOUSEHOLD, INCOME, TRANSACTIONS } from './data.js';
import { barChart, donutChart } from './charts.js';
import { budgetPage, dashboard, goalsPage, insightsPage, missing, nav, transactionsPage } from './views.js';

const KEY = 'hearth-ledger-v1';
const app = document.getElementById('app');

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.budgets)) return null;
    return parsed;
  } catch {
    return null;
  }
}

const saved = loadState();
const store = {
  household: HOUSEHOLD,
  transactions: saved ? saved.transactions : TRANSACTIONS.map((t) => ({ ...t })),
  budgets: saved ? saved.budgets : BUDGETS.map((b) => ({ ...b })),
  goals: saved ? saved.goals : GOALS.map((g) => ({ ...g })),
  bills: BILLS.map((b) => ({ ...b })),
  filter: 'All',
  save() {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ transactions: this.transactions, budgets: this.budgets, goals: this.goals }),
      );
    } catch {
      // Private browsing may refuse storage; the site still works in memory.
    }
  },
  categories() {
    return [...new Set(this.budgets.map((b) => b.category))];
  },
  spentIn(category) {
    return this.transactions
      .filter((t) => t.kind === 'out' && t.category === category)
      .reduce((s, t) => s + t.amount, 0);
  },
  savedAmount() {
    return this.spentIn('Savings');
  },
  monthTotals() {
    const income = this.transactions
      .filter((t) => t.kind === 'in')
      .reduce((s, t) => s + t.amount, 0);
    const spent = this.transactions
      .filter((t) => t.kind === 'out')
      .reduce((s, t) => s + t.amount, 0);
    const saved = this.savedAmount();
    const planned = this.budgets.reduce((s, b) => s + b.planned, 0);
    return { income, spent, saved, left: income - spent, daysLeft: 4, planned };
  },
  spendingByCategory() {
    const total = this.transactions
      .filter((t) => t.kind === 'out')
      .reduce((s, t) => s + t.amount, 0);
    return this.budgets
      .map((b) => ({
        category: b.category,
        value: this.spentIn(b.category),
        color: CATEGORY_COLORS[b.category] || '#888',
        share: total > 0 ? Math.round((this.spentIn(b.category) / total) * 100) : 0,
      }))
      .filter((c) => c.value > 0)
      .sort((a, b) => b.value - a.value);
  },
};

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  let html;
  let title;
  if (hash === '#/' || hash === '') {
    html = dashboard(store);
    title = 'Hearth Ledger — Household budget';
  } else if (hash.startsWith('#/transactions')) {
    html = transactionsPage(store);
    title = 'Transactions | Hearth Ledger';
  } else if (hash.startsWith('#/budget')) {
    html = budgetPage(store);
    title = 'Budget planner | Hearth Ledger';
  } else if (hash.startsWith('#/goals')) {
    html = goalsPage(store);
    title = 'Savings goals | Hearth Ledger';
  } else if (hash.startsWith('#/insights')) {
    html = insightsPage(store);
    title = 'Insights | Hearth Ledger';
  } else {
    html = missing();
    title = 'Not found | Hearth Ledger';
  }
  document.title = title;
  app.innerHTML = nav(hash.split('?')[0]) + '<main>' + html + '</main>';
  const donut = document.getElementById('donut');
  if (donut) donutChart(donut, store.spendingByCategory());
  const bars = document.getElementById('bars');
  if (bars) {
    const months = HISTORY.map((m) =>
      m.month === 'Nov'
        ? { month: 'Nov', income: store.monthTotals().income, spent: store.monthTotals().spent }
        : m,
    );
    barChart(bars, months);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'add-tx') {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!amount || amount <= 0) return;
    const id = 'u' + Date.now().toString(36);
    store.transactions.unshift({
      id,
      date: String(data.get('date') || 'Nov 26').slice(0, 12),
      desc: String(data.get('desc') || 'Transaction').slice(0, 80),
      category: String(data.get('category') || 'Groceries'),
      kind: data.get('kind') === 'in' ? 'in' : 'out',
      amount,
    });
    store.save();
    render();
    const note = document.getElementById('tx-note');
    if (note) note.textContent = 'Added — the dashboard and budget now include it.';
  } else if (form.id === 'add-goal') {
    const data = new FormData(form);
    const target = Number(data.get('target'));
    if (!target || target <= 0) return;
    store.goals.push({
      id: 'g' + Date.now().toString(36),
      name: String(data.get('name') || 'New goal').slice(0, 60),
      target,
      saved: Math.max(0, Number(data.get('saved')) || 0),
      note: 'Created by the household, November 2026.',
    });
    store.save();
    render();
  } else if (form.dataset.goal) {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!amount || amount <= 0) return;
    const goal = store.goals.find((g) => g.id === form.dataset.goal);
    if (goal) goal.saved = Math.min(goal.target, goal.saved + amount);
    store.save();
    render();
  }
});

app.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-filter]');
  if (chip) {
    store.filter = chip.dataset.filter;
    render();
    return;
  }
  const del = event.target.closest('[data-del]');
  if (del) {
    store.transactions = store.transactions.filter((t) => t.id !== del.dataset.del);
    store.save();
    render();
  }
});

app.addEventListener('change', (event) => {
  const input = event.target.closest('[data-plan]');
  if (!input) return;
  const value = Number(input.value);
  if (!Number.isFinite(value) || value < 0) return;
  const budget = store.budgets.find((b) => b.category === input.dataset.plan);
  if (budget) budget.planned = Math.round(value);
  store.save();
  render();
});

window.addEventListener('hashchange', render);
render();
