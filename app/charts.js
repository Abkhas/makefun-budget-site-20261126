// Harbor & Hearth — chart rendering.
// Plain SVG, no library: horizontal bars for spending by category, vertical
// bars for the six-month trend, and a donut for essentials vs discretionary.
// Each function returns an HTML string the views drop into the page.

import { formatMoney } from './format.js';

export function categoryBarChart(rows, maxWidth = 560) {
  const max = Math.max(...rows.map((r) => r.spent), 1);
  const bars = rows
    .map((r) => {
      const w = Math.max(2, Math.round((r.spent / max) * maxWidth));
      return (
        '<div class="chart-row">' +
        '<span class="chart-label">' + r.name + '</span>' +
        '<span class="chart-track"><span class="chart-fill" style="width:' + w + 'px;background:' + r.color + '"></span></span>' +
        '<span class="chart-value">' + formatMoney(r.spent) + '</span>' +
        '</div>'
      );
    })
    .join('');
  return '<div class="bar-chart" role="img" aria-label="Spending by category">' + bars + '</div>';
}

export function trendChart(trend) {
  const max = Math.max(...trend.map((t) => t.spent), 1);
  const cols = trend
    .map((t) => {
      const h = Math.max(8, Math.round((t.spent / max) * 150));
      const current = t.month === 'Nov' ? ' current' : '';
      return (
        '<div class="trend-col' + current + '">' +
        '<span class="trend-value">' + formatMoney(t.spent) + '</span>' +
        '<span class="trend-bar" style="height:' + h + 'px"></span>' +
        '<span class="trend-month">' + t.month + '</span>' +
        '</div>'
      );
    })
    .join('');
  return '<div class="trend-chart" role="img" aria-label="Spending trend, June to November">' + cols + '</div>';
}

export function essentialsDonut(essentials, discretionary) {
  const total = essentials + discretionary;
  const pct = total ? Math.round((essentials / total) * 100) : 0;
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    '<div class="donut-wrap">' +
    '<svg class="donut" width="150" height="150" viewBox="0 0 150 150" role="img" aria-label="Essentials ' + pct + ' percent of spending">' +
    '<circle cx="75" cy="75" r="' + r + '" fill="none" stroke="#e8ddc9" stroke-width="22"/>' +
    '<circle cx="75" cy="75" r="' + r + '" fill="none" stroke="#5b7a5e" stroke-width="22" stroke-dasharray="' + dash.toFixed(1) + ' ' + circ.toFixed(1) + '" transform="rotate(-90 75 75)"/>' +
    '<text x="75" y="72" text-anchor="middle" class="donut-pct">' + pct + '%</text>' +
    '<text x="75" y="92" text-anchor="middle" class="donut-cap">essentials</text>' +
    '</svg>' +
    '<ul class="donut-legend">' +
    '<li><span class="swatch" style="background:#5b7a5e"></span>Essentials — ' + formatMoney(essentials) + '</li>' +
    '<li><span class="swatch" style="background:#e8ddc9"></span>Discretionary — ' + formatMoney(discretionary) + '</li>' +
    '</ul>' +
    '</div>'
  );
}

export function progressBar(pct, color) {
  const safe = Math.max(0, Math.min(100, Math.round(pct * 100)));
  return (
    '<span class="bar"><span class="bar-fill" style="width:' + safe + '%;background:' + (color || '#5b7a5e') + '"></span></span>'
  );
}
