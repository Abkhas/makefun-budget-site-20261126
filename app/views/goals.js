// Harbor & Hearth — the savings goals view.
// Each goal shows its target, what is saved, the monthly amount still
// needed, and the target date — progress you can actually plan around.

import { store } from '../store.js';
import { formatMoney, formatPercent } from '../format.js';
import { progressBar } from '../charts.js';

export function renderGoals() {
  const goals = store.goals;
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);
  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalMonthly = goals.reduce((s, g) => s + g.monthly, 0);

  const cards = goals
    .map(
      (g) =>
        '<article class="goal-card">' +
        '<h3>' + g.name + '</h3>' +
        '<p class="goal-big">' + formatMoney(g.saved) + ' <span>of ' + formatMoney(g.target) + '</span></p>' +
        progressBar(g.saved / g.target, '#c4622d') +
        '<p class="goal-meta">' + formatPercent(g.saved, g.target) + ' saved · ' + formatMoney(g.target - g.saved) + ' to go</p>' +
        '<p class="goal-meta">Save <strong>' + formatMoney(g.monthly) + ' / month</strong> to reach it by <strong>' + g.targetDate + '</strong></p>' +
        '</article>',
    )
    .join('');

  return (
    '<section class="page-head"><p class="eyebrow">November 2026</p><h1>Savings goals</h1>' +
    '<p class="lede">Three things the household is saving for — and the monthly amount each one still needs.</p></section>' +
    '<section class="card"><div class="stat-grid small">' +
    '<div class="stat"><span class="stat-label">Saved across goals</span><span class="stat-num">' + formatMoney(totalSaved) + '</span><span class="stat-note">of ' + formatMoney(totalTarget) + ' total</span></div>' +
    '<div class="stat"><span class="stat-label">Still to save</span><span class="stat-num">' + formatMoney(totalTarget - totalSaved) + '</span></div>' +
    '<div class="stat"><span class="stat-label">Monthly, all goals</span><span class="stat-num">' + formatMoney(totalMonthly) + '</span><span class="stat-note">to stay on schedule</span></div>' +
    '<div class="stat"><span class="stat-label">This month’s plan</span><span class="stat-num">$1,500</span><span class="stat-note">set aside from income</span></div>' +
    '</div></section>' +
    '<div class="goal-grid">' + cards + '</div>' +
    '<section class="card"><h2>How the plan works</h2>' +
    '<p>Each month the household moves $1,500 into savings before spending anything else: $300 to the emergency fund, $250 to the holiday trip and $325 to the new roof fund, with the rest held for the next goal. The emergency fund comes first — at $300 a month it is full by June 2027, and only then does its share roll to the roof.</p></section>'
  );
}
