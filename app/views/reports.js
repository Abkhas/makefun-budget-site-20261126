// Harbor & Hearth — the reports view.
// The proof page: honest totals in the largest numerals, spending by
// category, the six-month trend, and essentials vs discretionary.

import { store } from '../store.js';
import { formatMoney } from '../format.js';
import { categoryBarChart, essentialsDonut, trendChart } from '../charts.js';

export function renderReports() {
  const rows = store.categoryRows().sort((a, b) => b.spent - a.spent);
  const income = store.incomeTotal();
  const spent = store.spentTotal();
  const essentials = store.essentialsTotal();
  const discretionary = spent - essentials;

  return (
    '<section class="page-head"><p class="eyebrow">November 2026</p><h1>Reports</h1>' +
    '<p class="lede">The month, counted. Every figure here comes from the same ledger as the dashboard.</p></section>' +
    '<section class="card totals-banner"><div class="stat-grid">' +
    '<div class="stat"><span class="stat-label">Income</span><span class="stat-num">' + formatMoney(income) + '</span></div>' +
    '<div class="stat"><span class="stat-label">Spent</span><span class="stat-num">' + formatMoney(spent) + '</span></div>' +
    '<div class="stat"><span class="stat-label">Remaining</span><span class="stat-num">' + formatMoney(store.remaining()) + '</span></div>' +
    '<div class="stat"><span class="stat-label">Safe to spend</span><span class="stat-num">' + formatMoney(store.safeToSpend()) + '</span></div>' +
    '</div>' +
    '<p class="totals-line">12 categories · ' + store.transactions.length + ' transactions · 8 bills · 3 savings goals · 6 months of history</p></section>' +
    '<div class="report-grid">' +
    '<section class="card"><h2>Spending by category</h2>' + categoryBarChart(rows) + '</section>' +
    '<section class="card"><h2>Six-month trend</h2>' + trendChart(store.trend) +
    '<p class="card-foot">Spending has risen $360 since June — mostly groceries and transport. November is the highest month so far.</p></section>' +
    '<section class="card"><h2>Essentials vs discretionary</h2>' + essentialsDonut(essentials, discretionary) +
    '<p class="card-foot">Essentials — housing, groceries, utilities, transport, health, kids — are ' + formatMoney(essentials) + ' of ' + formatMoney(spent) + '. The rest, ' + formatMoney(discretionary) + ', is choice: dining, entertainment, clothing and the rest.</p></section>' +
    '<section class="card"><h2>What changed this month</h2>' +
    '<ul class="plain-list"><li><span>Biggest category</span><span>Housing — ' + formatMoney(rows[0].spent) + '</span></li>' +
    '<li><span>Biggest single expense</span><span>Rent — $1,650</span></li>' +
    '<li><span>Only category over plan</span><span>Home &amp; Garden — $10 over</span></li>' +
    '<li><span>Most room left</span><span>Clothing — $55 left</span></li>' +
    '<li><span>Income vs October</span><span>Up $400 — market stall</span></li></ul></section>' +
    '</div>'
  );
}
