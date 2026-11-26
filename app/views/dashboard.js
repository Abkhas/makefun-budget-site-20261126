// Harbor & Hearth — the dashboard view.
// The month at a glance: income, spending, what's left, what's safe to
// spend, then category bars, bills due, savings goals and recent spending.

import { store } from '../store.js';
import { formatDate, formatMoney, formatPercent } from '../format.js';
import { progressBar } from '../charts.js';

export function renderDashboard() {
  const income = store.incomeTotal();
  const spent = store.spentTotal();
  const remaining = store.remaining();
  const safe = store.safeToSpend();
  const rows = store.categoryRows();
  const upcoming = store.upcomingBills();
  const recent = [...store.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);

  const bars = rows
    .map(
      (r) =>
        '<li class="cat-row">' +
        '<span class="cat-name">' + r.name + '</span>' +
        progressBar(r.pct, r.color) +
        '<span class="cat-figures">' + formatMoney(r.spent) + ' of ' + formatMoney(r.planned) + '</span>' +
        '<span class="state state-' + r.state + '">' + (r.state === 'over' ? 'Over' : r.state === 'near' ? 'Near limit' : 'On track') + '</span>' +
        '</li>',
    )
    .join('');

  const bills = upcoming
    .map(
      (b) =>
        '<li><span class="bill-name">' + b.name + '</span><span class="bill-due">Due ' + formatDate(b.due) + '</span><span class="bill-amount">' + formatMoney(b.amount) + '</span>' +
        (b.autopay ? '<span class="autopay">Autopay</span>' : '') + '</li>',
    )
    .join('');

  const goals = store.goals
    .map(
      (g) =>
        '<li class="goal-row"><span class="goal-name">' + g.name + '</span>' +
        progressBar(g.saved / g.target, '#c4622d') +
        '<span class="goal-figures">' + formatMoney(g.saved) + ' of ' + formatMoney(g.target) + ' · ' + formatPercent(g.saved, g.target) + '</span></li>',
    )
    .join('');

  const txns = recent
    .map(
      (t) =>
        '<li><span class="txn-date">' + formatDate(t.date) + '</span><span class="txn-desc">' + t.desc + '</span>' +
        '<span class="txn-amount ' + t.type + '">' + (t.type === 'income' ? '+' : '−') + formatMoney(t.amount) + '</span></li>',
    )
    .join('');

  const incomeList = store.incomeSources
    .map((s) => '<li><span>' + s.source + '</span><span>' + formatMoney(s.amount) + '</span></li>')
    .join('');

  return (
    '<section class="hero">' +
    '<p class="eyebrow">November 2026 · ' + store.household.name + '</p>' +
    '<h1>Your month, in balance.</h1>' +
    '<p class="lede">Income, spending and what is left — for one household, one month, all in one place.</p>' +
    '<div class="stat-grid">' +
    '<div class="stat"><span class="stat-label">Income</span><span class="stat-num">' + formatMoney(income) + '</span><span class="stat-note">3 sources this month</span></div>' +
    '<div class="stat"><span class="stat-label">Spent</span><span class="stat-num">' + formatMoney(spent) + '</span><span class="stat-note">across 12 categories</span></div>' +
    '<div class="stat highlight"><span class="stat-label">Remaining</span><span class="stat-num">' + formatMoney(remaining) + '</span><span class="stat-note">income minus spending</span></div>' +
    '<div class="stat safe"><span class="stat-label">Safe to spend</span><span class="stat-num">' + formatMoney(safe) + '</span><span class="stat-note">after $1,500 to savings</span></div>' +
    '</div>' +
    '</section>' +
    '<div class="dash-grid">' +
    '<section class="card span-2"><h2>Where the money went</h2>' +
    '<ul class="cat-list">' + bars + '</ul>' +
    '<p class="card-foot"><a href="#/budgets">See all budgets →</a></p></section>' +
    '<section class="card"><h2>Income this month</h2><ul class="plain-list">' + incomeList + '</ul>' +
    '<p class="card-foot">Total <strong>' + formatMoney(income) + '</strong></p></section>' +
    '<section class="card"><h2>Bills still due</h2><ul class="bill-list">' + bills + '</ul>' +
    '<p class="card-foot">' + upcoming.length + ' bills · ' + formatMoney(store.upcomingBillsTotal()) + ' still to pay · <a href="#/bills">All bills →</a></p></section>' +
    '<section class="card"><h2>Savings goals</h2><ul class="goal-list">' + goals + '</ul>' +
    '<p class="card-foot"><a href="#/goals">All goals →</a></p></section>' +
    '<section class="card span-2"><h2>Recent transactions</h2><ul class="txn-list">' + txns + '</ul>' +
    '<p class="card-foot"><a href="#/transactions">Full ledger →</a></p></section>' +
    '</div>'
  );
}
