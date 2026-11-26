// Harbor & Hearth — the budgets view.
// Planned vs actual for every category, with a plain-English state:
// on track, near the limit, or over — plus how rollover works.

import { store } from '../store.js';
import { formatMoney, formatPercent } from '../format.js';
import { progressBar } from '../charts.js';

export function renderBudgets() {
  const rows = store.categoryRows();
  const planned = store.plannedTotal();
  const spent = store.spentTotal();
  const over = rows.filter((r) => r.state === 'over');
  const near = rows.filter((r) => r.state === 'near');

  const list = rows
    .map(
      (r) =>
        '<li class="budget-row">' +
        '<span class="budget-name">' + r.name + '</span>' +
        progressBar(r.pct, r.color) +
        '<span class="budget-figures"><strong>' + formatMoney(r.spent) + '</strong> of ' + formatMoney(r.planned) + '</span>' +
        '<span class="budget-left ' + (r.remaining < 0 ? 'negative' : '') + '">' +
        (r.remaining < 0 ? formatMoney(-r.remaining) + ' over' : formatMoney(r.remaining) + ' left') + '</span>' +
        '<span class="state state-' + r.state + '">' + (r.state === 'over' ? 'Over' : r.state === 'near' ? 'Near limit' : 'On track') + '</span>' +
        '</li>',
    )
    .join('');

  return (
    '<section class="page-head"><p class="eyebrow">November 2026</p><h1>Budgets</h1>' +
    '<p class="lede">A plan for every category — what you meant to spend, what you spent, and what is left.</p></section>' +
    '<section class="card"><div class="stat-grid small">' +
    '<div class="stat"><span class="stat-label">Planned</span><span class="stat-num">' + formatMoney(planned) + '</span></div>' +
    '<div class="stat"><span class="stat-label">Spent</span><span class="stat-num">' + formatMoney(spent) + '</span></div>' +
    '<div class="stat"><span class="stat-label">Left in plan</span><span class="stat-num">' + formatMoney(planned - spent) + '</span></div>' +
    '<div class="stat"><span class="stat-label">Plan used</span><span class="stat-num">' + formatPercent(spent, planned) + '</span></div>' +
    '</div>' +
    '<p class="plain-note">' + over.length + ' categor' + (over.length === 1 ? 'y' : 'ies') + ' over budget · ' + near.length + ' near the limit · ' +
    (rows.length - over.length - near.length) + ' on track.</p>' +
    '<ul class="budget-list">' + list + '</ul></section>' +
    '<section class="card"><h2>How rollover works</h2>' +
    '<p>Money left in a category at the end of November rolls into December’s plan for that same category — so a quiet month builds a cushion for a busy one. Overspending does the opposite: it is taken out of next month’s plan first. Home &amp; Garden is $10 over this month, so December starts $10 tighter there.</p>' +
    '<p>Budgets are set per category, not per person — the whole household spends from the same plan, and the dashboard always shows the same numbers you see here.</p></section>'
  );
}
