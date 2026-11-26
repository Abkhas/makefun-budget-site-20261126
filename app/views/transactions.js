// Harbor & Hearth — the transactions ledger view.
// Filter by category or search text, add a transaction with the form, and
// watch the totals and running balance update immediately.

import { store } from '../store.js';
import { formatDate, formatMoney, formatMoneySigned } from '../format.js';

let filterCategory = 'all';
let filterSearch = '';

export function renderTransactions() {
  const cats = store.categories;
  const options = ['<option value="all">All categories</option>']
    .concat(cats.map((c) => '<option value="' + c.id + '"' + (filterCategory === c.id ? ' selected' : '') + '>' + c.name + '</option>'))
    .join('');

  const rows = filteredRows();
  const body = [...rows]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((t) => {
      const cat = cats.find((c) => c.id === t.category);
      const catName = t.type === 'income' ? 'Income' : cat ? cat.name : t.category;
      return (
        '<tr><td>' + formatDate(t.date) + '</td><td>' + t.desc + '</td><td>' + catName + '</td>' +
        '<td class="num ' + t.type + '">' + formatMoneySigned(t.amount, t.type) + '</td></tr>'
      );
    })
    .join('');

  const spentShown = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const incomeShown = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  return (
    '<section class="page-head"><p class="eyebrow">November 2026</p><h1>Transactions</h1>' +
    '<p class="lede">Every dollar in and out, with a running balance. Add a transaction and the totals move at once.</p></section>' +
    '<section class="card"><div class="filters">' +
    '<label>Category <select id="filter-category">' + options + '</select></label>' +
    '<label>Search <input id="filter-search" type="search" placeholder="Search descriptions…" value="' + escapeAttr(filterSearch) + '"></label>' +
    '<label>Month <select id="filter-month"><option>November 2026</option><option>October 2026</option></select></label>' +
    '</div>' +
    '<p class="filter-summary" id="filter-summary">' + rows.length + ' transactions · income ' + formatMoney(incomeShown) + ' · spending ' + formatMoney(spentShown) + '</p>' +
    '<div class="table-wrap"><table class="ledger"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead>' +
    '<tbody id="ledger-body">' + body + '</tbody></table></div>' +
    '<p class="card-foot">Running balance after all shown rows: <strong id="ledger-balance">' + formatMoney(store.remaining()) + '</strong> remaining this month.</p></section>' +
    '<section class="card"><h2>Add a transaction</h2>' +
    '<form id="add-form" class="add-form">' +
    '<label>Description <input name="desc" required maxlength="80" placeholder="e.g. Corner Market — weekly shop"></label>' +
    '<label>Category <select name="category">' + cats.map((c) => '<option value="' + c.id + '">' + c.name + '</option>').join('') + '</select></label>' +
    '<label>Amount ($) <input name="amount" type="number" min="1" step="0.01" required placeholder="0.00"></label>' +
    '<label>Type <select name="type"><option value="expense">Spending</option><option value="income">Income</option></select></label>' +
    '<button type="submit">Add transaction</button>' +
    '</form><p class="form-note" id="add-note">Added transactions appear in the ledger above and update every total on the site.</p></section>'
  );
}

function filteredRows() {
  const q = filterSearch.trim().toLowerCase();
  return store.transactions.filter((t) => {
    if (filterCategory !== 'all' && t.category !== filterCategory && !(filterCategory === 'income' && t.type === 'income')) return false;
    if (q && !t.desc.toLowerCase().includes(q)) return false;
    return true;
  });
}

function escapeAttr(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

export function bindTransactions(root) {
  const cat = root.querySelector('#filter-category');
  const search = root.querySelector('#filter-search');
  const month = root.querySelector('#filter-month');
  if (cat) cat.addEventListener('change', () => { filterCategory = cat.value; refreshLedger(root); });
  if (search) search.addEventListener('input', () => { filterSearch = search.value; refreshLedger(root); });
  if (month) month.addEventListener('change', () => {
    if (month.value === 'October 2026') {
      const note = root.querySelector('#filter-summary');
      if (note) note.textContent = 'October 2026 is not in this household’s ledger yet — showing November 2026.';
      month.value = 'November 2026';
    }
  });
  const form = root.querySelector('#add-form');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const desc = String(data.get('desc') || '').trim();
    const amount = Number(data.get('amount'));
    if (!desc || !amount) return;
    store.addTransaction({
      desc,
      category: String(data.get('category')),
      amount,
      type: String(data.get('type')),
      date: '2026-11-27',
    });
    const note = root.querySelector('#add-note');
    if (note) note.textContent = 'Added “' + desc + '” — ' + formatMoney(amount) + '. Totals updated everywhere.';
    form.reset();
  });
}

function refreshLedger(root) {
  // Re-render just the table body and summary without losing the form.
  const rows = filteredRows();
  const body = root.querySelector('#ledger-body');
  const summary = root.querySelector('#filter-summary');
  if (!body || !summary) return;
  const cats = store.categories;
  body.innerHTML = [...rows]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((t) => {
      const cat = cats.find((c) => c.id === t.category);
      const catName = t.type === 'income' ? 'Income' : cat ? cat.name : t.category;
      return '<tr><td>' + formatDate(t.date) + '</td><td>' + t.desc + '</td><td>' + catName + '</td><td class="num ' + t.type + '">' + formatMoneySigned(t.amount, t.type) + '</td></tr>';
    })
    .join('');
  const spentShown = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const incomeShown = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  summary.textContent = rows.length + ' transactions · income ' + formatMoney(incomeShown) + ' · spending ' + formatMoney(spentShown);
}
